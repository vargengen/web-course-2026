class PostsModel {
    constructor() {
        this.config = {
            API_URL: 'https://jsonplaceholder.typicode.com/posts',
            POSTS_PER_PAGE: 10,
            TOTAL_POSTS: 100,
        };

        this.posts = [];        
        this.currentPage = 1;     
        this.isLoading = false;   
        this.hasMore = true;     
        this.error = null;       
    }

    async loadNextPage() {
        if (this.isLoading || !this.hasMore) return;

        this.isLoading = true;
        this.error = null;

        try {
            const start = (this.currentPage - 1) * this.config.POSTS_PER_PAGE;
            const limit = this.config.POSTS_PER_PAGE;

            const response = await fetch(
                `${this.config.API_URL}?_start=${start}&_limit=${limit}`
            );

            if (!response.ok) {
                throw new Error(`Ошибка сети: ${response.status}`);
            }

            const newPosts = await response.json();

            if (newPosts.length === 0) {
                this.hasMore = false;
            } else {
                this.posts = [...this.posts, ...newPosts];
                this.currentPage++;
            }
        } catch (err) {
            this.error = 'Не удалось загрузить посты. Проверьте интернет.';
            console.error(err);
        } finally {
            this.isLoading = false;
        }
    }

    filterPosts(query) {
        if (!query) return this.posts;

        const lowerQuery = query.trim().toLowerCase();
        return this.posts.filter(post =>
            post.title.toLowerCase().includes(lowerQuery)
        );
    }

    getTotalLoaded() {
        return this.posts.length;
    }
}