from .catalog_service import get_catalog


class AssistantService:
    def __init__(self):
        self.catalog = get_catalog()

    def answer(self, question: str):
        question_lower = question.lower()
        scored = []

        for label, entry in self.catalog.items():
            haystack = " ".join(
                [
                    entry["display_name"],
                    entry["crop"],
                    entry["description"],
                    entry["treatment"],
                    entry["prevention"],
                    " ".join(entry["similar_diseases"]),
                ]
            ).lower()
            overlap = sum(1 for token in question_lower.split() if token in haystack)
            if overlap:
                scored.append((overlap, label, entry))

        scored.sort(reverse=True, key=lambda item: item[0])
        best_matches = [entry for _, _, entry in scored[:3]]

        if not best_matches:
            return {
                "answer": (
                    "Share the crop name, visible symptoms, and when the issue started. "
                    "I can then suggest likely diseases, immediate containment steps, and follow-up care."
                ),
                "related_diseases": [],
            }

        lead = best_matches[0]
        related_names = [entry["display_name"] for entry in best_matches]
        answer = (
            f"For a {lead['crop']} plant, the closest match from the knowledge base is {lead['display_name']}. "
            f"Start by {lead['treatment'].lower()} Prevention matters too: {lead['prevention'].lower()} "
            f"If symptoms are spreading quickly, isolate affected leaves and avoid overhead irrigation."
        )

        return {
            "answer": answer,
            "related_diseases": related_names,
        }


assistant_service = AssistantService()

