import sys,os,zipfile,io
from pathlib import Path
from cryptography.hazmat.primitives.asymmetric import rsa,padding
from cryptography.hazmat.primitives import hashes,serialization as ser
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
pad=padding.OAEP(mgf=padding.MGF1(hashes.SHA256()),algorithm=hashes.SHA256(),label=None)
secret=Path('out/local-v2.key')
if sys.argv[1]=='init':
 if not secret.exists():secret.write_bytes(rsa.generate_private_key(public_exponent=65537,key_size=3072).private_bytes(ser.Encoding.PEM,ser.PrivateFormat.PKCS8,ser.NoEncryption()))
 key=ser.load_pem_private_key(secret.read_bytes(),None)
 Path('out/recipient.pem').write_bytes(key.public_key().public_bytes(ser.Encoding.PEM,ser.PublicFormat.SubjectPublicKeyInfo))
elif sys.argv[1]=='seal':
 key=ser.load_pem_public_key(Path('recipient.pem').read_bytes())
 data=io.BytesIO()
 with zipfile.ZipFile(data,'w') as z:
  for item in ('film_v2.mp4','vertical_test.mp4','Landscape/final/film.qc.json','Lamp/final/film.qc.json'):
   z.write(Path('Build')/item,item)
 k=AESGCM.generate_key(256);n=os.urandom(12)
 Path('delivery.bin').write_bytes(key.encrypt(k,pad)+n+AESGCM(k).encrypt(n,data.getvalue(),None))
elif sys.argv[1]=='open':
 k=ser.load_pem_private_key(secret.read_bytes(),None)
 raw=zipfile.ZipFile('out/remote.zip').read('delivery.bin')
 payload=AESGCM(k.decrypt(raw[:384],pad)).decrypt(raw[384:396],raw[396:],None)
 with zipfile.ZipFile(io.BytesIO(payload)) as z:
  for item in ('film_v2.mp4','vertical_test.mp4','Landscape/final/film.qc.json','Lamp/final/film.qc.json'):
   z.extract(item,'StudioV2')

