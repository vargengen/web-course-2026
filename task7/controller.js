class PostsController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        this.searchTimeout = null;   
        this.currentQuery = '';     

        this.init();
    }

    init() {
        this.view.onSearchInput((query) => this.handleSearch(query));
        this.view.onBtnUpClick(() => this.scrollToTop());

        window.addEventListener('scroll', () => this.handleScroll());

        this.loadMore();

        this.setupInfiniteScroll();
    }

    async loadMore() {
        if (this.model.isLoading || !this.model.hasMore) return;

        this.view.setLoading(true);
        this.view.hideError();

        await this.model.loadNextPage();

        this.view.setLoading(false);

        if (this.model.error) {
            this.view.showError(this.model.error);
            return;
        }

        const postsToRender = this.currentQuery
            ? this.model.filterPosts(this.currentQuery)
            : this.model.posts;

        this.view.renderPosts(postsToRender, this.currentQuery);

        this.view.updateStats(
            this.model.getTotalLoaded(),
            this.model.config.TOTAL_POSTS
        );

        if (!this.model.hasMore && !this.currentQuery) {
            this.view.showEnd();
        }
    }

    handleSearch(query) {
        clearTimeout(this.searchTimeout);

        this.searchTimeout = setTimeout(() => {
            this.currentQuery = query.trim();

            const filtered = this.model.filterPosts(this.currentQuery);
            this.view.renderPosts(filtered, this.currentQuery);

            if (this.currentQuery) {
                this.view.hideEnd();
            } else if (!this.model.hasMore) {
                this.view.showEnd();
            }
        }, 300);
    }

    setupInfiniteScroll() {
        const sentinel = document.getElementById('sentinel');

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !this.currentQuery) {
                this.loadMore();
            }
        }, {
            rootMargin: '200px',
        });

        observer.observe(sentinel);
    }

    handleScroll() {
        const scrollTop = window.scrollY;

        if (scrollTop > 500) {
            this.view.setBtnUpVisible(true);
        } else {
            this.view.setBtnUpVisible(false);
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const model = new PostsModel();
    const view = new PostsView(model);
    new PostsController(model, view);
});