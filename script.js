// جلب العناصر
const htmlCode = document.getElementById("htmlCode");
const cssCode = document.getElementById("cssCode");
const jsCode = document.getElementById("jsCode");
const runBtn = document.getElementById("runBtn");
const output = document.getElementById("output");

// كود لتشغيل الكود المدمج
runBtn.addEventListener("click", () => {
    const code = `
        <!DOCTYPE html>
        <html lang="ar">
        <head>
            <meta charset="UTF-8">
            <style>
                ${cssCode.value}
            </style>
        </head>
        <body>
            ${htmlCode.value}
            <script>
                ${jsCode.value}
            <\/script>
        </body>
        </html>
    `;
    output.srcdoc = code;
});

// مثال تلقائي لبدء المستخدم بكود جاهز
htmlCode.value = `<h1>مرحباً بك!</h1>\n<p>هذا مثال على HTML</p>`;
cssCode.value = `body { text-align:center; background-color:#1e1e2f; color:#fff; } h1 { color:#ff6b6b; }`;
jsCode.value = `console.log("مرحباً بالعالم"); alert("تم تشغيل الكود!");`;

// تحسين تجربة المستخدم: تنفيذ الكود عند الضغط على Ctrl+Enter
document.addEventListener('keydown', function(e){
    if(e.ctrlKey && e.key === 'Enter'){
        runBtn.click();
    }
});
