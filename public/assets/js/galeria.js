// Galeria e posts do Instagram. Os links dos posts ficam em /assets/data/instagram.json.
// O Instagram só é carregado depois que a pessoa clica em "Mostrar os últimos posts aqui"
// (ou já aceitou os cookies do site), para não gravar cookies de terceiros sem aviso.
(function () {
  var box = document.querySelector("[data-insta-feed]");
  if (!box) return;
  var grid = box.querySelector(".insta-grid");
  var btn = box.querySelector(".insta-load");
  var note = box.querySelector(".insta-note");
  var posts = [];
  var loaded = false;

  function valid(u) {
    return typeof u === "string" && /^https:\/\/www\.instagram\.com\/(p|reel)\/[A-Za-z0-9_-]+\/?(\?.*)?$/.test(u);
  }

  function render() {
    if (loaded) return;
    loaded = true;
    if (btn) btn.hidden = true;
    if (note) note.hidden = true;
    posts.forEach(function (u) {
      var item = document.createElement("div");
      var bq = document.createElement("blockquote");
      bq.className = "instagram-media";
      bq.setAttribute("data-instgrm-permalink", u.split("?")[0]);
      bq.setAttribute("data-instgrm-version", "14");
      item.appendChild(bq);
      grid.appendChild(item);
    });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.instagram.com/embed.js";
    document.body.appendChild(s);
  }

  fetch(box.getAttribute("data-src"), { cache: "no-cache" })
    .then(function (r) { return r.ok ? r.json() : { posts: [] }; })
    .then(function (d) {
      posts = ((d && d.posts) || []).filter(valid).slice(0, 6);
      if (!posts.length) return;
      var consent = null;
      try { consent = localStorage.getItem("moby_consent"); } catch (e) {}
      if (consent === "yes") { render(); return; }
      if (btn) {
        btn.hidden = false;
        if (note) note.hidden = false;
        btn.addEventListener("click", render);
      }
    })
    .catch(function () {});
})();
