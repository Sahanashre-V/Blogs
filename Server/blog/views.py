from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django.utils.text import slugify
from django_filters.rest_framework import DjangoFilterBackend
from .models import Post, Category, Comment
from .serializers import PostSerializer, PostDetailSerializer, CategorySerializer, CommentSerializer

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = 'slug'


class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category']
    search_fields = ['title', 'content', 'excerpt']
    ordering_fields = ['created_at', 'title']

    permission_classes = []  # No auth required

    def perform_create(self, serializer):
        title = self.request.data.get("title", "")
        base_slug = slugify(title) or "post"
        slug = base_slug
        counter = 1
        # Ensure slug is unique
        while Post.objects.filter(slug=slug).exists():
            slug = f"{base_slug}-{counter}"
            counter += 1
        serializer.save(author_id=1, slug=slug)  # assumes a user with ID=1 exists


class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.filter(approved=True)
    serializer_class = CommentSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        post_id = self.request.query_params.get('post', None)
        if post_id:
            queryset = queryset.filter(post_id=post_id)
        return queryset
