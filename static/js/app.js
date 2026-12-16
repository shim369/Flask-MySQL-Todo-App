(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // data-lottie を持つ要素にアニメーションを表示する
  //   data-lottie : JSONのURL
  //   data-loop   : くり返し再生
  //   data-manual : 自動再生しない(JSから再生する)
  //   data-still  : 「視差効果を減らす」設定のときに表示するコマ
  const load = (el) => {
    const { lottie: path, still } = el.dataset;
    const manual = "manual" in el.dataset;
    const anim = window.lottie.loadAnimation({
      container: el,
      renderer: "svg",
      loop: "loop" in el.dataset,
      autoplay: !manual && !reduceMotion,
      path,
    });
    if (reduceMotion && still) {
      anim.addEventListener("DOMLoaded", () => anim.goToAndStop(Number(still), true));
    }
    return anim;
  };

  const animations = new Map();
  if (window.lottie) {
    document.querySelectorAll("[data-lottie]").forEach((el) => animations.set(el, load(el)));
  }

  // 削除:確認 → アニメーション → 送信
  const dialog = document.getElementById("delete-dialog");
  if (!dialog) return;

  const nameEl = dialog.querySelector("[data-delete-name]");
  const okButton = dialog.querySelector("[data-delete-ok]");
  const cancelButton = dialog.querySelector("[data-delete-cancel]");
  const anim = animations.get(dialog.querySelector("[data-lottie]"));
  let target = null;
  let deleting = false;

  document.querySelectorAll("form[data-delete]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      target = form;
      nameEl.textContent = form.dataset.delete;
      dialog.showModal();
    });
  });

  cancelButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("cancel", (event) => {
    if (deleting) event.preventDefault();
  });

  okButton.addEventListener("click", () => {
    if (deleting) return;
    deleting = true;
    okButton.disabled = true;
    cancelButton.disabled = true;

    let sent = false;
    const send = () => {
      if (sent) return;
      sent = true;
      target.submit();
    };

    if (!anim || !anim.isLoaded || reduceMotion) {
      send();
      return;
    }
    anim.addEventListener("complete", send);
    anim.goToAndPlay(0, true);
    setTimeout(send, 2500); // 再生が止まっても必ず送信する
  });

  // ブラウザの「戻る」で復元されたときに、ダイアログを初期状態へ戻す
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) window.location.reload();
  });
})();
