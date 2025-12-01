from fastapi import HTTPException
from fastapi import Request
import requests
PHP_VERIFY_URL = "http://localhost:8081/api/verify"

async def verify_php_token(request:Request):
    cookies = request.cookies  
    print("PYTHON COOKIES:", cookies)
    r = requests.post(PHP_VERIFY_URL, cookies=cookies)
    verify_data = r.json()
    if not verify_data.get("success"):
        raise HTTPException(
        status_code=401,
        detail="token_invalid"
    )
    return verify_data