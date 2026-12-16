import logging

logger = logging.getLogger("airia.router")

class AiriaRouter:
    """
    Simulates the AIRIA Routing Engine.
    Routes tasks to models based on risk and complexity.
    """
    
    MODELS = {
        "low_risk": "llama-3-70b-instruct",
        "high_stake": "gpt-4o",
        "complex_reasoning": "claude-3-5-sonnet"
    }

    def route_task(self, task_metadata: dict) -> str:
        """
        Determines the best model for the given task.
        """
        priority = task_metadata.get("priority", "low")
        risk_level = task_metadata.get("risk_level", "low")
        
        if risk_level == "high" or priority == "critical":
            selected_model = self.MODELS["high_stake"]
        elif task_metadata.get("requires_deep_reasoning"):
            selected_model = self.MODELS["complex_reasoning"]
        else:
            selected_model = self.MODELS["low_risk"]
            
        logger.info(f"AIRIA Routing Engine: Task {task_metadata.get('id')} -> {selected_model}")
        return selected_model

# Singleton instance
routing_engine = AiriaRouter()
