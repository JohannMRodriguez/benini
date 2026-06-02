from fastapi import FastAPI
from resources.WavyResource import router

# run server with command: python -m uvicorn server:app

app = FastAPI()

app.include_router(router)