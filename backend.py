from fastapi import FastAPI
import uvicorn

app = FastAPI()

@app.get("/name")
def get_name():
    return {"name": "Faiz"}

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=5000)
