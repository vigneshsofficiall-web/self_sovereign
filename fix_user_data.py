"""
Re-encrypt corrupted fields for user 'vignesh'.
The gender, dob, and mobile were stored with truncated encryption.
This script re-encrypts them properly.
"""
import hashlib, base64, mysql.connector
from Crypto.Cipher import AES
from Crypto import Random

class AESCipher(object):
    def __init__(self, key):
        self.bs = AES.block_size
        self.key = hashlib.sha256(key.encode()).digest()
    def encrypt(self, raw):
        raw = self._pad(raw)
        iv = Random.new().read(AES.block_size)
        cipher = AES.new(self.key, AES.MODE_CBC, iv)
        result = base64.b64encode(iv + cipher.encrypt(raw.encode()))
        return result.decode('utf-8')  # Return string, not bytes
    def _pad(self, s):
        return s + (self.bs - len(s) % self.bs) * chr(self.bs - len(s) % self.bs)

# ============================================
# EDIT THESE VALUES with your actual data
# ============================================
USERNAME = "vignesh"
GENDER = "Male"           # Change if needed
DOB = "01-01-2000"        # Change to your actual DOB (DD-MM-YYYY)
MOBILE = "9876543210"     # Change to your actual mobile number
# ============================================

obj = AESCipher(USERNAME)
gender_enc = obj.encrypt(GENDER)
dob_enc = obj.encrypt(DOB)
mobile_enc = obj.encrypt(MOBILE)

print(f"Encrypting for user: {USERNAME}")
print(f"Gender: {GENDER} -> {gender_enc} (len={len(base64.b64decode(gender_enc))})")
print(f"DOB: {DOB} -> {dob_enc} (len={len(base64.b64decode(dob_enc))})")
print(f"Mobile: {MOBILE} -> {mobile_enc} (len={len(base64.b64decode(mobile_enc))})")

mydb = mysql.connector.connect(host='localhost', user='root', password='', database='self_sovereign')
cur = mydb.cursor()
cur.execute("UPDATE sw_user_register SET gender=%s, dob=%s, mobile=%s WHERE username=%s",
            (gender_enc, dob_enc, mobile_enc, USERNAME))
mydb.commit()
print(f"\n Updated {cur.rowcount} record(s) successfully!")
cur.close()
mydb.close()
