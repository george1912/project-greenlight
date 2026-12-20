#!/usr/bin/env python3
"""Create or structurally validate a pharmacology content handoff; never imports it."""
import argparse, json, pathlib, re, sys
from urllib.parse import urlparse

ROOT = pathlib.Path(__file__).resolve().parent.parent
PREFIX = 'const pharmFoundation = '
KINDS = {'study-guide', 'mnemonic', 'quick-tip', 'practice-question', 'visual', 'video'}
ID = re.compile(r'^[a-z0-9][a-z0-9-]{2,79}$')

def foundation():
    text = (ROOT / 'pharm-foundation-data.js').read_text(encoding='utf-8')
    return json.loads(text.split(PREFIX, 1)[1].strip().removesuffix(';'))

def week_map(number):
    return next((w for w in foundation()['weeks'] if w['week'] == number), None)

def template(week, topic):
    found = week_map(week)
    if not found: raise ValueError('Week is not a mapped instructional/review week')
    selected = next((t for t in found['topics'] if t['id'] == topic), None)
    if not selected: raise ValueError('Topic ID does not belong to that week')
    return {'schemaVersion':'1.0','courseId':'pharmacology','week':week,
            'sources':[{'id':'source-1','title':'REPLACE with source title','locator':'REPLACE with page or slide','access':'private-course','rights':'unknown'}],
            'items':[{'id':'replace-with-unique-id','topicId':topic,'kind':'study-guide','title':'REPLACE with a short title','body':'REPLACE with source-based original text','sourceIds':['source-1'],'reviewStatus':'draft'}]}

def validate(pack):
    errors=[]
    def err(path, msg): errors.append(f'{path}: {msg}')
    if not isinstance(pack,dict): return ['pack: must be an object']
    allowed={'schemaVersion','courseId','week','sources','items'}
    for key in set(pack)-allowed: err(key,'unexpected field')
    if pack.get('schemaVersion')!='1.0': err('schemaVersion','must be 1.0')
    if pack.get('courseId')!='pharmacology': err('courseId','must be pharmacology')
    week=pack.get('week'); mapped=week_map(week) if type(week) is int else None
    if not mapped: err('week','must be an integer for a mapped week')
    topics={t['id'] for t in mapped['topics']} if mapped else set()
    def short_text(value, path, maxlen=1200):
        if not isinstance(value,str) or not value.strip(): err(path,'must be nonempty text'); return False
        if len(value)>maxlen: err(path,f'exceeds {maxlen} characters')
        if re.search(r'<\s*/?\s*[a-zA-Z!]',value): err(path,'HTML is not accepted')
        if 'REPLACE' in value: err(path,'replace the template placeholder')
        return True
    sources=pack.get('sources'); source_ids=set()
    if not isinstance(sources,list) or not 1<=len(sources)<=30: err('sources','must have 1–30 entries');sources=[]
    for i,src in enumerate(sources):
        path=f'sources[{i}]'
        if not isinstance(src,dict): err(path,'must be an object');continue
        for key in set(src)-{'id','title','locator','access','rights','url'}: err(f'{path}.{key}','unexpected field')
        sid=src.get('id')
        if not isinstance(sid,str) or not ID.fullmatch(sid): err(path+'.id','must be a lowercase hyphenated identifier')
        elif sid in source_ids: err(path+'.id','duplicate source ID')
        else: source_ids.add(sid)
        short_text(src.get('title'),path+'.title',200);short_text(src.get('locator'),path+'.locator',250)
        if not isinstance(src.get('access'),str) or src['access'] not in {'private-course','public'}:err(path+'.access','must be private-course or public')
        if not isinstance(src.get('rights'),str) or src['rights'] not in {'unknown','permitted','link-only'}:err(path+'.rights','must be unknown, permitted or link-only')
        if 'url' in src:
            u=src['url'];parsed=urlparse(u) if isinstance(u,str) else None
            if not parsed or parsed.scheme!='https' or not parsed.hostname or parsed.username or parsed.password:err(path+'.url','must be an HTTPS URL without credentials')
            if src.get('access')=='private-course':err(path+'.url','private source links must not be included in a handoff')
    items=pack.get('items'); item_ids=set()
    if not isinstance(items,list) or not 1<=len(items)<=60:err('items','must have 1–60 entries');items=[]
    for i,item in enumerate(items):
        path=f'items[{i}]'
        if not isinstance(item,dict):err(path,'must be an object');continue
        for key in set(item)-{'id','topicId','kind','title','body','sourceIds','reviewStatus','question','choices','answerIndex','rationale','altText','url'}:err(path+'.'+key,'unexpected field')
        iid=item.get('id')
        if not isinstance(iid,str) or not ID.fullmatch(iid):err(path+'.id','must be a lowercase hyphenated identifier')
        elif iid in item_ids:err(path+'.id','duplicate item ID')
        else:item_ids.add(iid)
        if not isinstance(item.get('topicId'),str) or item['topicId'] not in topics:err(path+'.topicId','must match a topic ID from this week')
        kind=item.get('kind')
        if not isinstance(kind,str) or kind not in KINDS:err(path+'.kind','unsupported resource type')
        short_text(item.get('title'),path+'.title',160);short_text(item.get('body'),path+'.body',1800)
        if item.get('reviewStatus')!='draft':err(path+'.reviewStatus','must be draft; approval is a separate human review')
        refs=item.get('sourceIds')
        if not isinstance(refs,list) or not refs or not all(isinstance(ref,str) and ref in source_ids for ref in refs):err(path+'.sourceIds','must reference at least one declared source')
        if kind=='practice-question':
            short_text(item.get('question'),path+'.question',700);short_text(item.get('rationale'),path+'.rationale',1200)
            choices=item.get('choices')
            if not isinstance(choices,list) or not 2<=len(choices)<=6:err(path+'.choices','must have 2–6 text choices');choices=[]
            for j,choice in enumerate(choices):short_text(choice,f'{path}.choices[{j}]',400)
            ans=item.get('answerIndex')
            if type(ans) is not int or not 0<=ans<len(choices):err(path+'.answerIndex','must be a zero-based index into choices')
        if kind=='visual':short_text(item.get('altText'),path+'.altText',500)
        if kind=='video':
            url=item.get('url');parsed=urlparse(url) if isinstance(url,str) else None
            if not parsed or parsed.scheme!='https' or parsed.hostname not in {'youtube.com','www.youtube.com','youtu.be','www.tiktok.com','tiktok.com'} or parsed.username or parsed.password:err(path+'.url','must be an HTTPS YouTube or TikTok URL without credentials')
    return errors

def main():
    parser=argparse.ArgumentParser(description=__doc__);sub=parser.add_subparsers(dest='cmd',required=True)
    l=sub.add_parser('topics');l.add_argument('--week',type=int,required=True);l.add_argument('--gaps',action='store_true',help='include resource-slot status for each topic')
    t=sub.add_parser('template');t.add_argument('--week',type=int,required=True);t.add_argument('--topic',required=True)
    v=sub.add_parser('validate');v.add_argument('file',type=pathlib.Path)
    p=sub.add_parser('preview');p.add_argument('file',type=pathlib.Path)
    args=parser.parse_args()
    try:
        if args.cmd=='topics':
            mapped=week_map(args.week)
            if not mapped:raise ValueError('Week is not a mapped instructional/review week')
            for topic in mapped['topics']:
                print(topic['id']+'\t'+topic['title'])
                if args.gaps:print('  '+', '.join(f'{kind}: {state}' for kind,state in topic['slots'].items()))
            return 0
        if args.cmd=='template':print(json.dumps(template(args.week,args.topic),indent=2,ensure_ascii=False));return 0
        if args.file.stat().st_size>1_000_000:raise ValueError('Pack exceeds 1 MB')
        with args.file.open(encoding='utf-8') as f:pack=json.load(f)
        errors=validate(pack)
        if errors:
            print('Pack needs changes:');print('\n'.join('- '+e for e in errors));return 1
        print(f"Structurally valid: Week {pack['week']}, {len(pack['items'])} item(s), {len(pack['sources'])} source(s).")
        if args.cmd=='preview':
            sources={s['id']:s for s in pack['sources']}
            for item in pack['items']:
                print(f"\n{item['kind']} · {item['topicId']} · {item['title']}\n{item['body']}")
                for ref in item['sourceIds']:
                    source=sources[ref];print(f"  Source: {source['title']} — {source['locator']} ({source['access']}; rights {source['rights']})")
                if item['kind']=='practice-question':
                    print('  Question: '+item['question'])
                    for n,choice in enumerate(item['choices']):print(f'  {n}: {choice}')
                    print(f"  Answer: {item['answerIndex']} · {item['rationale']}")
                if item['kind']=='visual':print('  Text alternative: '+item['altText'])
                if item['kind']=='video':print('  Link: '+item['url'])
        print('Draft only. Source accuracy, rights, safety and site integration still require review; no files were changed.')
        return 0
    except (OSError,ValueError,KeyError,json.JSONDecodeError) as exc:
        print('Cannot process pack:',exc,file=sys.stderr);return 2
if __name__=='__main__':sys.exit(main())
