import React from "react"

const Element = () => {
    return <div>
        <div class="container">
            <div class="head">
                <div class="tabs__btn">
                    <button id="tabs-html" class="tabs">HTML</button>
                    <button id="tabs-css" class="tabs">CSS</button>
                    <button id="tabs-js" class="tabs">js</button>
                </div>
                <div class="text">
                    <p id="content" class="content">HTML (от англ. HyperText Markup Language — «язык гипертекстовой разметки») — стандартизированный язык гипертекстовой
                        разметки документов для просмотра веб-страниц в браузере. Веб-браузеры получают HTML документ от сервера по протоколам
                        HTTP/HTTPS или открывают с локального диска, далее интерпретируют код в интерфейс, который будет отображаться на экране
                        монитора.</p>
                </div>
            </div>
        </div>
    </div>;

    const TabsContent = document.getElementById("content");
TabsContent.textContent = "HTML (от англ. HyperText Markup Language — «язык гипертекстовой разметки») — стандартизированный язык гипертекстовой разметки документов для просмотра веб-страниц в браузере. Веб-браузеры получают HTML документ от сервера по протоколам HTTP/HTTPS или открывают с локального диска, далее интерпретируют код в интерфейс, который будет отображаться на экране монитора."

const TabsHtml = document.getElementById("tabs-html");
const TabsCss = document.getElementById("tabs-css");
const TabsJs = document.getElementById("tabs-js");

function enableHtml(){
    TabsHtml.style.backgroundColor ="#fff" 
    TabsContent.textContent = "HTML (от англ. HyperText Markup Language — «язык гипертекстовой разметки») — стандартизированный язык гипертекстовой разметки документов для просмотра веб-страниц в браузере. Веб-браузеры получают HTML документ от сервера по протоколам HTTP/HTTPS или открывают с локального диска, далее интерпретируют код в интерфейс, который будет отображаться на экране монитора."
    TabsCss.style.backgroundColor = "#6ee7c8"
    TabsJs.style.backgroundColor = "#6ee7c8"
}
function enableCss(){
    TabsCss.style.backgroundColor = "#fff"
    TabsContent.textContent = "CSS (англ. Cascading Style Sheets «каскадные таблицы стилей») — формальный язык декорирования и описания внешнего вида документа (веб-страницы), написанного с использованием языка разметки (чаще всего HTML или XHTML). Также может применяться к любым XML-документам, например, к SVG или XUL."
    TabsHtml.style.backgroundColor = "#6ee7c8"
    TabsJs.style.backgroundColor = "#6ee7c8"
}
function enableJs(){
    TabsJs.style.backgroundColor = "#fff"
    TabsContent.textContent = "Первый JavaScript-движок создан Бренданом Айхом в Netscape Communications для браузера Netscape Navigator. Движок получил кодовое имя SpiderMonkey и был написан на языке программирования Си. Впоследствии движок обновлялся, и была достигнута совместимость движка с третьей редакцией спецификации ECMA-262."
    TabsCss.style.backgroundColor = "#6ee7c8"
    TabsHtml.style.backgroundColor = "#6ee7c8"
}

TabsHtml.addEventListener("click",enableHtml)
TabsCss.addEventListener("click", enableCss)
TabsJs.addEventListener("click", enableJs)
}

export default Element;