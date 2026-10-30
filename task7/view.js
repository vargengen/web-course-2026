class PostsView {
    constructor(model) {
        this.model = model;
        this.config = model.config;

        this.cacheElements();
    }

    cacheElements() {
        this.postsContainer = document.getElementById('posts');
        this.loadingEl = document.getElementById('loading');
        this.errorEl = document.getElementById('error');
        this.emptyEl = document.getElementById('empty');
        this.endEl = document.getElementById('end');
        this.statsEl = document.getElementById('stats');
        this.searchInput = document.getElementById('search');
        this.btnUp = document.getElementById('btn-up');
    }


    renderPosts(posts, query = '') {
        this.postsContainer.innerHTML = '';

        if (posts.length === 0) {
            this.emptyEl.classList.remove('hidden');
            this.endEl.classList.add('hidden');
            return;
        }

        this.emptyEl.classList.add('hidden');

        const colorIndex = (userId) => `color-${userId % 5}`;

        posts.forEach(post => {
            const card = document.createElement('article');
            card.className = `post-card ${colorIndex(post.userId)}`;

            const header = document.createElement('div');
            header.className = 'post-header';

            const author = document.createElement('div');
            author.className = 'post-author';

            const avatar = document.createElement('img');
            avatar.className = 'post-avatar';
            avatar.src = `https://i.pravatar.cc/80?img=${post.userId}`;
            avatar.alt = `Автор ${post.userId}`;
            avatar.loading = 'lazy';

            const authorName = document.createElement('span');
            authorName.textContent = `Автор ${post.userId}`;

            author.append(avatar, authorName);

            const id = document.createElement('span');
            id.className = 'post-id';
            id.textContent = `#${post.id}`;

            header.append(author, id);

            const title = document.createElement('h2');
            title.className = 'post-title';
            this.highlightText(title, post.title, query);

            const body = document.createElement('p');
            body.className = 'post-body';
            body.textContent = post.body;

            card.append(header, title, body);
            this.postsContainer.appendChild(card);
        });
    }

    highlightText(element, text, query) {
        if (!query) {
            element.textContent = text;
            return;
        }

        const lowerText = text.toLowerCase();
        const lowerQuery = query.toLowerCase();

        let lastIndex = 0;
        let index = lowerText.indexOf(lowerQuery);

        if (index === -1) {
            element.textContent = text;
            return;
        }

        while (index !== -1) {
            element.appendChild(
                document.createTextNode(text.slice(lastIndex, index))
            );

            const mark = document.createElement('mark');
            mark.textContent = text.slice(index, index + query.length);
            element.appendChild(mark);

            lastIndex = index + query.length;
            index = lowerText.indexOf(lowerQuery, lastIndex);
        }

        if (lastIndex < text.length) {
            element.appendChild(
                document.createTextNode(text.slice(lastIndex))
            );
        }
    }

    setLoading(isLoading) {
        if (isLoading) {
            this.loadingEl.classList.remove('hidden');
        } else {
            this.loadingEl.classList.add('hidden');
        }
    }

    showError(message) {
        this.errorEl.textContent = message;
        this.errorEl.classList.remove('hidden');
    }

    hideError() {
        this.errorEl.classList.add('hidden');
    }

    showEnd() {
        this.endEl.classList.remove('hidden');
    }

    hideEnd() {
        this.endEl.classList.add('hidden');
    }

    updateStats(loaded, total) {
        this.statsEl.textContent = `Загружено: ${loaded} из ${total}`;
    }

    setBtnUpVisible(visible) {
        if (visible) {
            this.btnUp.classList.remove('hidden');
        } else {
            this.btnUp.classList.add('hidden');
        }
    }

    onSearchInput(callback) {
        this.searchInput.addEventListener('input', (e) => {
            callback(e.target.value);
        });
    }

    onBtnUpClick(callback) {
        this.btnUp.addEventListener('click', callback);
    }
}