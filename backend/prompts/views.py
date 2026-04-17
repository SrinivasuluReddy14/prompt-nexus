from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .models import Prompt
import redis

r = redis.Redis(host='redis', port=6379, db=0)


@csrf_exempt
def prompt_list(request):

    if request.method == "GET":

        prompts = Prompt.objects.all()

        data = []

        for p in prompts:
            data.append({
                "id": str(p.id),
                "title": p.title,
                "complexity": p.complexity
            })

        return JsonResponse(data, safe=False)

    elif request.method == "POST":

        data = json.loads(request.body)

        prompt = Prompt.objects.create(
            title=data["title"],
            content=data["content"],
            complexity=data["complexity"]
        )

        return JsonResponse({"id": str(prompt.id)})
        

@csrf_exempt
def prompt_detail(request, id):

    try:
        prompt = Prompt.objects.get(id=id)

        views = r.incr(f"prompt:{id}:views")

        return JsonResponse({
            "id": str(prompt.id),
            "title": prompt.title,
            "content": prompt.content,
            "complexity": prompt.complexity,
            "view_count": views
        })

    except Prompt.DoesNotExist:
        return JsonResponse({"error": "Prompt not found"}, status=404)