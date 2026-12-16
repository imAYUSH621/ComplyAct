import random

class AiriaEvals:
    """
    Simulates AIRIA's native Evaluation features.
    Tracks Faithfulness, Answer Relevance, and Hallucination scores.
    """
    
    def get_score(self, task_id: str, metric: str) -> float:
        """
        Simulates scoring for a specific metric.
        """
        # In a real scenario, this would call AIRIA api
        if metric == "faithfulness":
            # Random score between 0.7 and 1.0 for demonstration
            return round(random.uniform(0.7, 1.0), 2)
        elif metric == "answer_relevance":
            return round(random.uniform(0.8, 1.0), 2)
        return 0.9

    def validate_action(self, task_id: str, faithfulness_threshold: float = 0.8) -> bool:
        """
        Checks if the action's faithfulness score is above the threshold.
        """
        score = self.get_score(task_id, "faithfulness")
        if score < faithfulness_threshold:
            print(f"Safety Trigger: Faithfulness score {score} is below threshold {faithfulness_threshold}. Halting for human review.")
            return False
        return True

eval_engine = AiriaEvals()
