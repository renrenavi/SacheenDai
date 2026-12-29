// Loads PracticeQ's booking form into #intakeq on appointment.html.
window.intakeq = "6b300186a35ea0fefbf651be"; // the practice's PracticeQ id
{
  const code = document.createElement("script");
  code.src = "https://intakeq.com/js/widget.min.js?1";
  code.async = true;
  document.head.append(code);
}
