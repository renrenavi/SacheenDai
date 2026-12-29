// Loads PracticeQ's booking form into #intakeq when the visitor gets near it, so people who
// only read the page make no contact with PracticeQ.
{
  const place = document.querySelector("#intakeq");
  const near = new IntersectionObserver(seen => {
    if (!seen.some(e => e.isIntersecting)) return;
    near.disconnect();
    window.intakeq = "6b300186a35ea0fefbf651be"; // the practice's PracticeQ id
    const code = document.createElement("script");
    code.src = "https://intakeq.com/js/widget.min.js?1";
    code.async = true;
    document.head.append(code);
  }, { rootMargin: "800px" });
  near.observe(place);
}
