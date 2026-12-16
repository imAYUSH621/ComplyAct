import asyncio
from typing import List, Dict
from .router import routing_engine
from .evals import eval_engine

class AiriaWorkflow:
    """
    Orchestrates the 3-agent "Active Agent" pattern:
    Agent A (Collector) -> Agent B (Compliance) -> Agent C (HITL if needed).
    """
    
    def __init__(self):
        self.reasoning_stream = []

    async def run(self, task_id: str, source: str) -> Dict:
        """
        Executes the multi-agent workflow.
        """
        self.reasoning_stream = []
        
        # --- PHASE 1: Agent A (Collector) ---
        self._log(f"Agent A [Collector]: Initializing data retrieval from {source}...")
        await asyncio.sleep(1) # Simulate network lag
        data = {"id": task_id, "content": f"Sample data from {source}", "risk_level": "medium"}
        self._log(f"Agent A [Collector]: Successfully retrieved data for task {task_id}.")

        # --- PHASE 2: Agent B (Compliance) ---
        model = routing_engine.route_task(data)
        self._log(f"AIRIA Routing Engine: Task {task_id} -> Using {model} for compliance check.")
        
        self._log(f"Agent B [Compliance]: Running AIRIA-Governed logic using {model}...")
        await asyncio.sleep(2) # Simulate reasoning
        
        # Get Evaluation Score
        faithfulness = eval_engine.get_score(task_id, "faithfulness")
        self._log(f"AIRIA Evals: Faithfulness score = {faithfulness}")

        # --- PHASE 3: Agent C (HITL / Safety Trigger) ---
        if faithfulness < 0.8:
            self._log(f"Agent C [Safety]: Faithfulness score {faithfulness} below 0.8. Triggering Graceful Halt.")
            return {
                "status": "HALTED",
                "reason": "Low faithfulness score",
                "score": faithfulness,
                "logs": self.reasoning_stream
            }
        
        self._log(f"Agent B [Compliance]: Compliance check passed.")
        return {
            "status": "COMPLETED",
            "score": faithfulness,
            "logs": self.reasoning_stream
        }

    def _log(self, message: str):
        print(message)
        self.reasoning_stream.append(message)

# Singleton instance
active_workflow = AiriaWorkflow()
