import copy, importlib.util, json, pathlib, subprocess, sys, tempfile, unittest

ROOT=pathlib.Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location('pharm_pack',ROOT/'scripts/pharm_pack.py')
pack=importlib.util.module_from_spec(spec);spec.loader.exec_module(pack)

class ContentPacks(unittest.TestCase):
    def setUp(self):
        self.valid={'schemaVersion':'1.0','courseId':'pharmacology','week':2,
            'sources':[{'id':'course-source','title':'Course slides','locator':'slides 26–29','access':'private-course','rights':'unknown'}],
            'items':[{'id':'tip-01','topicId':'pharm-w02-culture-beliefs','kind':'quick-tip','title':'Ask about preferences','body':'Ask the person about their own preferences.','sourceIds':['course-source'],'reviewStatus':'draft'}]}
    def test_valid_and_cli_is_read_only(self):
        self.assertEqual(pack.validate(self.valid),[])
        with tempfile.TemporaryDirectory() as temp:
            path=pathlib.Path(temp)/'pack.json';path.write_text(json.dumps(self.valid))
            before=path.read_bytes();p=subprocess.run([sys.executable,str(ROOT/'scripts/pharm_pack.py'),'validate',str(path)],capture_output=True,text=True)
            self.assertEqual(p.returncode,0,p.stderr);self.assertEqual(path.read_bytes(),before)
            self.assertIn('no files were changed',p.stdout)
    def test_cross_week_unknown_source_html_and_review_claim_rejected(self):
        bad=copy.deepcopy(self.valid);bad['items'][0].update(topicId='pharm-w03-hypertension',sourceIds=['no-such-source'],body='<script>bad</script>',reviewStatus='approved')
        errors='\n'.join(pack.validate(bad))
        for part in ('topicId','sourceIds','HTML','reviewStatus'):self.assertIn(part,errors)
    def test_questions_validate_options_and_answer(self):
        bad=copy.deepcopy(self.valid);bad['items'][0].update(kind='practice-question',question='Choose one',choices=['a','b'],answerIndex=3,rationale='Explanation')
        self.assertIn('answerIndex','\n'.join(pack.validate(bad)))
        bad['items'][0]['answerIndex']=1;self.assertEqual(pack.validate(bad),[])
    def test_source_links_and_invalid_shapes_are_rejected(self):
        bad=copy.deepcopy(self.valid);bad['sources'][0].update(url='https://example.org/private',access='private-course');self.assertIn('private source links','\n'.join(pack.validate(bad)))
        bad=copy.deepcopy(self.valid);bad['items'][0]['kind']=[];bad['items'][0]['topicId']=[];self.assertGreaterEqual(len(pack.validate(bad)),2)
    def test_foundation_ids_and_slots_are_unique_and_complete(self):
        f=pack.foundation();ids=[]
        for week in f['weeks']:
            for topic in week['topics']:
                ids.append(topic['id']);self.assertEqual(set(topic['slots']),pack.KINDS)
        self.assertEqual(len(ids),len(set(ids)));self.assertGreaterEqual(len(ids),70)
if __name__=='__main__':unittest.main()
