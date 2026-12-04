"use strict";

const commentForm = document.getElementById("storyCommentForm");
const commentInput = document.getElementById("storyCommentInput");
const commentStatus = document.getElementById("storyCommentStatus");
const commentList = document.getElementById("storyCommentList");
const commentStorageKey = `eatopia-blog-comments:${location.pathname}`;

let comments = [];
try {
  const saved = JSON.parse(localStorage.getItem(commentStorageKey) || "[]");
  if (Array.isArray(saved)) {
    comments = saved.filter(comment => typeof comment === "string" && comment.trim());
  }
} catch {
  // The article and comment form remain available without browser storage.
}

function appendComment(message) {
  const item = document.createElement("li");
  item.textContent = message;
  commentList.appendChild(item);
}

comments.forEach(appendComment);
commentInput.addEventListener("input", () => commentInput.setCustomValidity(""));

commentForm.addEventListener("submit", event => {
  event.preventDefault();
  const message = commentInput.value.trim();
  if (!message) {
    commentInput.setCustomValidity("Bạn hãy nhập nội dung bình luận.");
    commentInput.reportValidity();
    return;
  }

  comments.push(message);
  try {
    localStorage.setItem(commentStorageKey, JSON.stringify(comments));
    commentStatus.textContent = "Đã lưu bình luận trên trình duyệt này.";
  } catch {
    commentStatus.textContent = "Bình luận chỉ hiển thị trong lần mở trang này.";
  }
  appendComment(message);
  commentForm.reset();
  commentInput.focus();
});

const likeButton = document.getElementById("storyLike");
const likeCount = document.getElementById("storyLikeCount");
const likeStorageKey = `eatopia-blog-like:${location.pathname}`;
let liked = false;

try {
  liked = localStorage.getItem(likeStorageKey) === "1";
} catch {
  // Liking remains available for this page view.
}

function renderLike() {
  likeButton.setAttribute("aria-pressed", String(liked));
  likeCount.textContent = liked ? "1" : "0";
}

renderLike();
likeButton.addEventListener("click", () => {
  liked = !liked;
  renderLike();
  try {
    if (liked) localStorage.setItem(likeStorageKey, "1");
    else localStorage.removeItem(likeStorageKey);
  } catch {
    // Keep the current button state when storage is unavailable.
  }
});

const shareButton = document.getElementById("storyShare");
const shareStatus = document.getElementById("storyShareStatus");
const shareLink = document.getElementById("storyShareLink");
const facebookShare = document.getElementById("storyShareFacebook");
const emailShare = document.getElementById("storyShareEmail");
const articleTitle = document.querySelector("article h1").textContent;
const shareUrl = new URL(location.href);
shareUrl.hash = "";

const isWebPage = /^https?:$/.test(shareUrl.protocol);
const isLocalHost = ["localhost", "127.0.0.1", "[::1]"].includes(shareUrl.hostname);
if (isWebPage && !isLocalHost) {
  const facebookUrl = new URL("https://www.facebook.com/sharer/sharer.php");
  facebookUrl.searchParams.set("u", shareUrl.href);
  facebookShare.href = facebookUrl.href;
  const subject = encodeURIComponent(articleTitle);
  const body = encodeURIComponent(`${articleTitle}\r\n\r\n${shareUrl.href}`);
  emailShare.href = `mailto:?subject=${subject}&body=${body}`;
} else {
  for (const link of [facebookShare, emailShare]) {
    link.addEventListener("click", event => {
      event.preventDefault();
      shareLink.hidden = true;
      shareStatus.textContent = "Hãy mở bài viết từ địa chỉ web công khai để chia sẻ.";
    });
  }
}

shareButton.addEventListener("click", async () => {
  shareStatus.textContent = "";
  shareLink.hidden = true;

  if (typeof navigator.share === "function" && isWebPage && !isLocalHost) {
    try {
      await navigator.share({ title: articleTitle, url: shareUrl.href });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(shareUrl.href);
    shareStatus.textContent = "Đã sao chép liên kết bài viết.";
  } catch {
    shareLink.value = shareUrl.href;
    shareLink.hidden = false;
    shareLink.focus();
    shareLink.select();
    shareStatus.textContent = "Liên kết đã được chọn để bạn sao chép.";
  }
});
