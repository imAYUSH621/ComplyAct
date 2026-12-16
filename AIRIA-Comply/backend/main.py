from fastapi import FastAPI, WebSocket, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
import asyncio
import json
from airia.workflow import active_workflow

app = FastAPI(title="AIRIA-COMPLY Backend")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connected WebSocket clients
clients = []

@app.websocket("/ws/reasoning")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    clients.append(websocket)
    try:
        while True:
            await websocket.receive_text()
    except:
        clients.remove(websocket)

async def broadcast_log(message: str):
    for client in clients:
        try:
            await client.send_text(json.dumps({"type": "log", "message": message}))
        except:
            pass

@app.get("/health")
def health_check():
    return {"status": "healthy", "platform": "AIRIA-Native"}

@app.post("/start-audit")
async def start_audit(background_tasks: BackgroundTasks, source: str = "Slack"):
    task_id = "TASK-" + str(asyncio.get_event_loop().time()).replace(".", "")
    background_tasks.add_task(run_workflow, task_id, source)
    return {"task_id": task_id, "status": "QUEUED"}

async def run_workflow(task_id: str, source: str):
    """
    Runs the workflow and streams logs to WebSockets.
    """
    # Override the _log method to broadcast to WebSockets
    original_log = active_workflow._log
    
    async def shadowed_log(message: str):
        original_log(message)
        await broadcast_log(message)
        
    active_workflow._log = shadowed_log
    
    result = await active_workflow.run(task_id, source)
    
    await broadcast_log(f"--- Workflow Final State: {result['status']} ---")
    
    # Restore original log if needed
    active_workflow._log = original_log

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
