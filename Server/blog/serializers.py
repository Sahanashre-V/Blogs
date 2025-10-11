from rest_framework import serializers
from .models import Post, Category, Comment

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'created_at']

class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ['id', 'post', 'name', 'email', 'content', 'created_at', 'approved']
        read_only_fields = ['approved']

class PostSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.username', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    comments_count = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = [
            'id', 'title', 'slug', 'author', 'author_name',
            'category', 'category_name', 'content', 'excerpt',
            'image', 'published', 'created_at', 'updated_at', 'comments_count'
        ]
        # 🔥 Important: mark 'slug', 'author', 'created_at', 'updated_at' as read-only
        read_only_fields = ['slug', 'author', 'created_at', 'updated_at']

    def get_comments_count(self, obj):
        return obj.comments.filter(approved=True).count()

class PostDetailSerializer(PostSerializer):
    comments = CommentSerializer(many=True, read_only=True)

    class Meta(PostSerializer.Meta):
        fields = PostSerializer.Meta.fields + ['comments']