import pathlib,sys
sys.path.insert(0,str(pathlib.Path(__file__).parent));from parse_sathee import parse
fixture=(pathlib.Path(__file__).parent/'fixtures/sathee.html').read_text(encoding='utf8');item=parse(fixture)
assert 'electrophilic substitution' in item['text'] and item['status']=='unverified' and item['source_id']=='sathee'
print('SATHEE parser fixture: PASS')
