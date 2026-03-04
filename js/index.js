const sum_front = 'summry: '


//样式变量定义 方便修改
const s_v = {
    // 段落间距
    paragraph_spacing: '20px 30px',
    base_font_size: '16px',
    letter_spacing: `letter-spacing:0.1em;`,
    line_height: `line-height:28px!important;`,
}


// func  用于 获取配置项


//  配置项   头像 作者 主题色   日期-- 显示与否

// 如果头像为空  默认使用  // 支持上传 本地图片转化为base64

let avatar_img = '';
let theme = ''

// 作者名字
let author = '';

let time_show = '';

function getOption() {
    let index = $('#theme').val()
    avatar_img = $('#avatar').val()
    author = $('#author').val()
    theme = themes[Number(index)]
    time_show = $('#time').val()


}

// 定义主题色   可以定义多个主题   默认为红色

// 主题色 红黑  墨绿 明亮  增加了主题可以在这里配置


let themes = [Red_black, Dark_green, Bright, Fresh];

getOption()

// 给 input 添加监听事件
$('#avatar').on('change', function () {
    avatar_img = $('#avatar').val()
})
$('#author').on('change', function () {
    author = $('#author').val()
})
$('#theme').on('change', function () {
    let index = $('#theme').val()
    theme = themes[Number(index)]
    getStyles()
})
$('#time').on('change', function () {
    time_show = $('#time').val()
})


// 样式定制

let stylesObj = {};

function getStyles() {
    stylesObj = {
        // 文章背景样式  整体样式
        artcle_bg: ` line-height:28px!important;overflow-wrap: break-word; word-wrap: break-word;   min-height: 30vh;${theme.gridBackground}background-size: 20px 20px;background-position: 50%;`, // 链接样式
        link_style: `color: ${theme.link_color} !important; text-decoration: underline;`
        // 加粗高亮样式
        ,
        bold: `padding:2px 5px ; font-weight: bold;background-color: ${theme.highlight_background} ;  color: ${theme.highlight_color} !important; `,

        img: `width: 100% !important; margin:10px auto ; margin-bottom:0!important;`,
        img_section: `margin:0 30px ; transform:translateY(-30px);`,
        img_des: `margin:0 !important;text-align: center;font-size:12px!important; color: ${theme.img_des_color} !important;`,

        //  段落样式
        p: `text-align:justify;text-justify:inter-ideograph; padding:${s_v.paragraph_spacing} !important;font-size:${s_v.base_font_size}; font-weight: 400;${s_v.line_height} ${s_v.letter_spacing}`,

        head: ``,
        head1: `padding-left: 20px; font-size: 23px !important ; color: ${theme.h1_color}!important ; font-weight:bold ;`,
        head2: `padding-left: 25px; font-size: 20px !important; color: ${theme.h2_color} ; font-weight:bold ;`,

        // 定义一级标题序号样式
        h1_order: `padding-left: 28px; font-size: 25px ; color: ${theme.h1_order_color} ; font-weight:bold ;`,

        // 二级标题序号样式
        h2_order: `padding-left: 28px; font-size: 20px ; color: ${theme.h2_order_color} ; font-weight:bold ;`,

        // 摘要样式
        summary: `${s_v.line_height} ${s_v.letter_spacing}margin-left:20px ; font-size: 17px !important ; color: ${theme.sum_color} !important;`,

        // 下滑线引用样式

        blockquote_udline: `background:${theme.quote_undline_color} no-repeat left 18px;background-size:100% 4px ;  font-size: 20px !important;text-align: center !important;`,


        // 普通引用
        norm_quate: `${s_v.line_height} ${s_v.letter_spacing}background:${theme.nor_quate_bg} ;border-right: 2px solid ${theme.nor_quate_l_color}; ;border-left: 5px solid ${theme.nor_quate_r_color}; padding: 20px; margin: 10px;`,

        // 带有边框的引用
        border_quate: `${s_v.line_height} ${s_v.letter_spacing} justify-content: center;align-items: center;display:flex ;flex-direction: column; padding:10px; `, // 没有启用
        border_quate_cntent: `text-align: center;white-space: nowrap;word-break: keep-all;`, //上边框
        svg1: `width:40px;fill:${theme.svg_color}; margin-left: auto;`, //下边框
        svg2: `width:40px;fill:${theme.svg_color}; transform: rotateZ(180deg);margin-right: auto;`,

        // 文献扩展
        paperStyle: `color:${theme.paper_color} ;font-size:15px ; line-height:28px ;position:relative;margin:20px;display:flex;`, //paper
        paper: `${s_v.line_height} ${s_v.letter_spacing}position:relative ; `,
        paper_p: ` margin:5px 0 !important;${s_v.letter_spacing}margin-left:20px; font-size:14px !important;color:${theme.paper_color}`,
        paper_content: `height: 100%;overflow:hidden;position: relative;`,
        paper_father: `width:100%;overflow-x:hidden; overflow-y: auto;max-height: 130px;
            margin-bottom: -17px;
            margin-right: -17px;
            position: relative;`, // paper_head
        paper_head: `line-height:25px;margin-left:10px;border-bottom:3px solid ${theme.paper_head_color} ; color:${theme.paper_head_text_color} ; width:max-content`, // 文献边框
        paper_border: `background:${theme.paper_border_color};width:6px ; height:20px ; border-radius:3px ;margin-left:auto;margin-top:auto ;margin-bottom:auto;`,

        // 有序引用
        order_p: `display:flex`,
        order_quote: `padding-left:18px`, // 普通引用内的有序 序号 样式
        quate_order: `margin-right:10px;font-size: 16px; color: ${theme.nor_quate_color} !important;`, // 普通引用无序序号样式
        quate_norder: `${s_v.line_height} ${s_v.letter_spacing}${theme.nor} display:inline-block; margin-right:10px; margin-top:5px ;font-size: 16px; background: ${theme.nor_quate_color} !important; flex-shrink: 0;`,


        // 说明书样式
        explanation_op: `color:${theme.ep_op_color} ; font-size:15px ; font-weight:bold ;`,

        //
        explanation_head: `line-height:20px;width:max-content;margin:0 auto ; color:${theme.ep_head_color} ; font-size:18px !important ; font-weight:bold ;text-align:center;border-bottom:3px ${theme.ep_underline} solid ;`,

        explanation: `background:${theme.ep_bg} ;color:${theme.ep_color} ; font-size:15px ; line-height:28px;margin:10px; padding:10px 20px;`,

        explanation_p: `color:${theme.ep_color}`,

        /**
         *  头部样式定义开始
         *
         * **/

        // 用户头像样式

        avatar: `margin-top: 1rem ;width: 5rem !important; height: 5rem !important; border-radius: 50%; margin-right: 10px; background-image: url(${avatar_img}); background-size: cover;`, // 用户名样式
        authorName: `text-align:center; font-size: ${s_v.base_font_size};  font-weight: bold;  color: ${theme.author_color} !important;`, // 文章顶部模块
        atc_top: "display: flex;   margin-bottom: 20px;  padding: 10px 20px; justify-content: space-around; height:12rem;", // 文章顶部的间隔线
        act_line: `height: 70%; width: 1px;  background-color: ${theme.line_color}; align-self: flex-start;`, // 文章顶部右侧样式 阅读时间框
        act_right: `font-size:16px;margin-top:10px ;border: 1px solid #d37354; height: 75%; padding:0 15px; width: 7.6rem; display: flex;  flex-direction: column; justify-content: space-around; align-items: center; color: ${theme.read_time_color};`, // 文章顶部右侧样式 中间部分
        act_r_r2: "display: flex;flex-direction: column;align-items: center;", // 文章顶部左侧部分
        act_left: `display: flex;flex-direction: column;align-items: center; gap: 1rem;  height: 100% ;`,


        // 阅读时长数字
        act_r_r2_time: "color: black; font-size: 23px;  font-weight: bold;", // 阅读时长文字
        act_r_r3_text: " color: gray; font-size: 13px; text-align: center;",


        /**
         *  头部样式定义结束
         * **/

        // 进度条h1基础样式
        progress: "width: 94% !important; height: 10px; border-radius: 5px; margin: 30px auto !important ;", // 进度条h2基础样式

        progress2: "width: 94% !important; height: 7px; border-radius: 1px; margin: 20px auto !important ;",


    }
    for (const key in stylesObj) {
        stylesObj[key] = rh(stylesObj[key]);
    }

}

getStyles();
// 不要对样式去换行  否则会出现问题  通用的基础样式
//  一个用于去除多余换行的函数

function rh(text) {
    // 去除多余的换行（多个换行变成两个换行）
    text = text.replace(/\n{3,}/g, '\n\n');

    // 去除每个 `;` 后多余的空格
    text = text.replace(/;\s+/g, ';');

    // 去除每行前后的空格
    text = text.replace(/^\s+/gm, ''); // 去掉每行开始的空格
    text = text.replace(/\s+$/gm, ''); // 去掉每行结束的空格

    // 可选：确保每个样式结尾没有多余的换行
    text = text.replace(/\n$/, '');

    return text;
}

// 遍历 stylesObj 对象，使用 rh() 函数处理每个样式字符串


<!--自定义扩展-->

// 扩展：支持 $$ $$ 图片描述
const imageSourceExtension = {
    name: 'imageSource', level: 'inline', // 是内联级别的解析器
    start(text) {
        // 匹配 $$ 的起始位置
        return text.match(/\$\$/)?.index;
    }, tokenizer(text) {
        // 匹配 $$ 包裹的内容，提取中间的部分
        const rule = /^\$\$(.*?)\$\$/;
        const match = rule.exec(text);
        if (match) {
            // 假设 $$ 中包含的是图片路径或说明文字
            const sourceValue = match[1].trim();  // 提取 $$ 中的内容
            const token = {
                type: 'imageSource', raw: match[0], // 完整的 $$ 包裹的字符串
                imgSrc: sourceValue.slice(0, sourceValue.indexOf('|')), // $$ 中的内容（路径或说明）以 | 分隔
                des: sourceValue.slice(sourceValue.indexOf('|') + 1).trim() // $$ 中的描述部分
            };
            return token;
        }
    }, renderer(token) {
        // 渲染为自定义的 <section> 标签，显示 $$ 中的内容（可以做图片描述）
        const imgSrc = token.imgSrc;
        const des = token.des;
        if (imgSrc.startsWith('http')) {
            // 假设 $$ 中包含图片的 URL，渲染为图片
            return `<section style="${stylesObj.img_section}"><img src="${imgSrc}" alt="image description" style="${stylesObj.img}"/><p style="${stylesObj.img_des}">${des}</p></section>`;
        } else {
            // 否则当作描述文字处理
            return `<span style="${stylesObj.img_des}">${des}</span>`;
        }
    }
};

// 扩展：支持 $sum 摘要文本
const summaryExtension = {
    name: 'summary', level: 'inline', start(text) {
        // 匹配 $sum 的起始位置
        return text.match(/\$sum/)?.index;
    }, tokenizer(text) {
        // 匹配 $sum 包裹的内容
        const rule = /^\$sum(.*?)\$/;
        const match = rule.exec(text);
        if (match) {
            const summaryContent = match[1].trim();  // 提取 $sum 中的内容
            const token = {
                type: 'summary', raw: match[0], // 完整的 $sum 包裹的字符串
                content: summaryContent, // $sum 中的内容（摘要文字）
            };
            return token;
        }
    }, renderer(token) {
        // 渲染为自定义的 <p> 标签，显示为摘要
        return `<p style="${stylesObj.summary}">${sum_front} ${token.content}</p>`;
    }
};

// 扩展：支持 $yy 下划线引用
const underlineReferenceExtension = {
    name: 'underlineReference', level: 'inline', start(text) {
        // 匹配 $yy 的起始位置
        return text.match(/\$yy/)?.index;
    }, tokenizer(text) {
        // 匹配 $yy 包裹的内容
        const rule = /^\$yy(.*?)\$/;
        const match = rule.exec(text);
        if (match) {
            const referenceContent = match[1].trim();  // 提取 $yy 中的内容
            const token = {
                type: 'underlineReference', raw: match[0], // 完整的 $yy 包裹的字符串
                content: referenceContent, // $yy 中的内容（引用文字）
            };
            return token;
        }
    }, renderer(token) {
        // 渲染为带下划线的引用文本
        return `<h2 style="text-align: center;margin:0 30px;"><span style="${stylesObj.blockquote_udline}">${token.content}</span> </h2>`;
    }
};

// 扩展： 引用一段话 $ref  $
// 扩展：支持 $ref $ 引用  有边框的引用
const referenceExtension = {
    name: 'reference', level: 'inline', start(text) {
        // 匹配 $ref$ 的起始位置，确保它是完整的开始标记
        return text.match(/\$ref/)?.index;
    }, tokenizer(text) {
        // 匹配 $ref$ 包裹的内容，确保以 $ref 开头和 $ 结尾
        const rule = /^\$ref(.*?)\$/;
        const match = rule.exec(text);
        if (match) {
            const referenceContent = match[1].trim();  // 提取 $ref$ 中的内容
            const token = {
                type: 'reference', raw: match[0], // 完整的 $ref$ 包裹的字符串
                content: referenceContent, // $ref$ 中的内容（引用文字）
            };
            return token;
        }
    }, renderer(token) {
        // 渲染为引用文本并加上边框和自定义样式
        let svg1 = `<svg style="${stylesObj.svg1}" data-name="k1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 137.19 93.17">
            <defs>
                <style>
                    .cls-1 {
                        stroke-width: 0px;
                    }
                </style>
            </defs>
            <g id="g1" data-name="name1">
                <path class="cls-1" d="m136.79,34.41C135.8,13.2,123.2,1.15,101.73.44c-13.9-.46-27.84-.09-41.76-.09,0-.1,0-.2,0-.3C45.04.05,30.09-.1,15.15.12,7.05.24,1.72,5.14.25,12.51c-1.58,7.87,4.69,12.06,10.75,15.17,2.51,1.29,5.95,1.03,8.97,1.04,23.77.03,47.54-.1,71.31-.09,13.7,0,14.55.9,14.59,14.2.04,12.14-.25,24.29.11,36.41.25,8.38,6.85,13.89,15.62,13.93,8.8.04,15.1-5.4,15.26-14.05.28-14.9.62-29.84-.07-44.71Zm-9.82,5.17c-.28,12.47-.35,24.94-.52,37.41-.04,3.13,0,6.4-4.51,6.33-4.14-.06-5.96-2.09-5.9-6.36.17-11.8.13-23.61.02-35.41-.16-16.69-6.04-22.55-22.62-22.69-5.77-.05-11.55.14-17.32.17-5.77.03-11.55,0-17.32,0-13.25,0-26.49,0-39.74-.02-3.43,0-7.18.3-7.07-4.82.09-4.59,3.24-5.4,6.97-5.39,26.49.07,53.09-1.34,79.43.68,23.43,1.79,28.99,11.45,28.58,30.1Z"/>
            </g>
        </svg>`;
        let svg2 = `<svg style="${stylesObj.svg2}" data-name="k1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 137.19 93.17">
            <defs>
                <style>
                    .cls-1 {
                        stroke-width: 0px;
                    }
                </style>
            </defs>
            <g id="g1" data-name="name1">
                <path class="cls-1" d="m136.79,34.41C135.8,13.2,123.2,1.15,101.73.44c-13.9-.46-27.84-.09-41.76-.09,0-.1,0-.2,0-.3C45.04.05,30.09-.1,15.15.12,7.05.24,1.72,5.14.25,12.51c-1.58,7.87,4.69,12.06,10.75,15.17,2.51,1.29,5.95,1.03,8.97,1.04,23.77.03,47.54-.1,71.31-.09,13.7,0,14.55.9,14.59,14.2.04,12.14-.25,24.29.11,36.41.25,8.38,6.85,13.89,15.62,13.93,8.8.04,15.1-5.4,15.26-14.05.28-14.9.62-29.84-.07-44.71Zm-9.82,5.17c-.28,12.47-.35,24.94-.52,37.41-.04,3.13,0,6.4-4.51,6.33-4.14-.06-5.96-2.09-5.9-6.36.17-11.8.13-23.61.02-35.41-.16-16.69-6.04-22.55-22.62-22.69-5.77-.05-11.55.14-17.32.17-5.77.03-11.55,0-17.32,0-13.25,0-26.49,0-39.74-.02-3.43,0-7.18.3-7.07-4.82.09-4.59,3.24-5.4,6.97-5.39,26.49.07,53.09-1.34,79.43.68,23.43,1.79,28.99,11.45,28.58,30.1Z"/>
            </g>
        </svg>`;
        // 渲染为带边框的引用文本
        return `<section style="${stylesObj.border_quate}">${svg1}${token.content} ${svg2}</section>`;
    }
};


//  文献扩展  $L     $   上边固定一个参考文献字样   右侧边框圆角
const paperReferenceExtension = {
    name: 'paperReference', level: 'block', // 修改为 'block' 以支持换行
    start(text) {
        console.log("paperReferenceExtension")
        // 去除掉文本的换行符
        text = text.replace(/\n/g, '');
        // 匹配 $L 的起始位置
        return text.match(/\$L/)?.index;
    }, tokenizer(text) {
        // 匹配 $L 包裹的内容
        const rule = /^\$L(.*?)\$/;
        const match = rule.exec(text);
        if (match) {
            let paperContent = match[1].trim();  // 提取 $L 中的内容
            // 去除换行符
            paperContent = paperContent.replace(/\n/g, '');
            const token = {
                type: 'paperReference', raw: match[0], // 完整的 $L 包裹的字符串
                content: paperContent, // $L 中的内容（引用文字）
            };
            return token;
        }
    }, renderer(token) {
        // 渲染为带下划线的引用文本
        let border = ``

        // 依据 [*] 进行分割
        let Arr = token.content.split(/\[\d+\]/);
        let paperHtml = ''

        if (Arr.length > 1) {
            Arr.shift()  // 移除第一个空项
            for (let i = 0; i < Arr.length; i++) {
                paperHtml += `<p style="${stylesObj.paper_p}">[${i + 1}] ${Arr[i]}</p>`
            }
        } else {
            paperHtml = token.content
        }

        let contentHtml = `<section style="${stylesObj.paperStyle}"><section style="${stylesObj.paper_father}" class="father">${paperHtml}</section>${border}</section>`

        return `<section style="${stylesObj.paper}"><h3 style="${stylesObj.paper_head}">参考文献</h3> <section class="container" style="${stylesObj.paper_content}"> ${contentHtml}</section> </section>`;
    }
}

// 说明数扩展   $b   [标题]   [内容1] 1111    [内容2]  11111    $   会别解析为 一个说明书
const explanationExtension = {
    name: 'explanation', level: 'block', // 使用 block 类型来支持多行
    start(text) {
        console.log("explanationExtension")
        // 去除文本中的换行符
        text = text.replace(/\n/g, '');
        // 匹配 $b 的起始位置
        return text.match(/\$b/)?.index;
    }, tokenizer(text) {
        // 匹配 $b 包裹的内容
        const rule = /^\$b(.*?)\$/;
        const match = rule.exec(text);
        if (match) {
            let explanationContent = match[1].trim();  // 提取 $b 中的内容
            // 去除换行符
            explanationContent = explanationContent.replace(/\n/g, '');
            const token = {
                type: 'explanation', raw: match[0], // 完整的 $b 包裹的字符串
                content: explanationContent, // $b 中的内容（说明书文字）
            };
            return token;
        }
    }, renderer(token) {
        // 匹配获取 标题和 事项 内容
        const matches = token.content.match(/\[([^\]]+)\]/g);
        let extractedContent = matches.map(match => match.slice(1, -1));
        let nonBracketContent = token.content.split(/\[.*?\]/)  // 使用正则分割字符串，去掉方括号及其内容
            .filter(item => item.trim().length > 0)  // 过滤掉空字符串
            .map(item => item.trim());  // 去除多余的空格
        let title = extractedContent?.[0];
        let options = extractedContent?.slice(1); //除了第一个


        // 依据 [标题] 和 [内容] 进行分割
        let explanationHtml = '';

        if (options.length > 1) {

            for (let i = 0; i < options.length; i++) {
                explanationHtml += `<p style="${stylesObj.explanation_p}"><span style="${stylesObj.explanation_op}">${options[i]}</span> ${nonBracketContent[i]}</p>`;
            }
        } else {
            explanationHtml = token.content;  // 如果没有匹配的分段内容
        }

        let contentHtml = `<section style="${stylesObj.explanationStyle}">${explanationHtml}</section>`;

        return `<section style="${stylesObj.explanation}"><h3 style="${stylesObj.explanation_head}">${title}</h3>  ${contentHtml} </section>`;
    }
};


// 使用扩展
marked.use({
    extensions: [imageSourceExtension,    // 图片描述扩展
        summaryExtension,        // 摘要扩展
        underlineReferenceExtension, // 下划线引用扩展
        referenceExtension, paperReferenceExtension, explanationExtension]
});


console.log(marked)

// 自定义渲染器
var rendererMD = new marked.Renderer()

rendererMD.link = function (href, title, text) {
    return `<a  style="${stylesObj.link_style}" href="${href}" title="${title || text}" target="_blank">${text}</a>`
}

// 引用
rendererMD.blockquote = function (text) {
    console.log(text)
    let parsedText = marked.parseInline(text.text);

    // 对引用的text 进行解析  根据 一个分割符进行分割  上一个分割符开始到下一个分割符之间的内容 为一个引用段落
    // 引用 分割 符号为 %#
    let parsedTextArr = parsedText.split('%#');
    // 判断是否有引用段落
    let parsedTextArrHtml = ''

    if (parsedTextArr.length > 1) {
        parsedTextArr.shift()
        for (let i = 0; i < parsedTextArr.length; i++) {
            parsedTextArrHtml += `<p style="${stylesObj.order_p}"> <span style="${stylesObj.quate_order}">${i + 1}.</span> <span>${parsedTextArr[i]}</span> </p>`

        }
        //     如果大于1表示是有序的段落
        return `<blockquote style="${stylesObj.norm_quate}">${parsedTextArrHtml}</blockquote>`

    } else {
        parsedTextArrHtml = parsedText

    }


    // 无序列表 符号 和有序列表符号只能存在一个  无序列表的符号是 %*  有序列表的符号是 %#

    // 无序序号 小圆圈

    parsedTextArr = parsedText.split('%*');
    parsedTextArrHtml = ''

    if (parsedTextArr.length > 1) {
        parsedTextArr.shift()
        for (let i = 0; i < parsedTextArr.length; i++) {
            parsedTextArrHtml += `<p style="${stylesObj.order_p}"> <span style="${stylesObj.quate_norder}"> </span>  <span>${parsedTextArr[i]}</span> </p>`

        }
        //     如果大于1表示是有序的段落
        return `<blockquote style="${stylesObj.norm_quate}">${parsedTextArrHtml}</blockquote>`

    } else {
        parsedTextArrHtml = parsedText

    }


    // 遍历分割后的数组   生成引用段落 添加序号  span

    return `<blockquote style="${stylesObj.norm_quate}">${parsedTextArrHtml}</blockquote>`


}

// 加粗
rendererMD.strong = function (text) {
    return `<strong style="${stylesObj.bold}" >${text.text}</strong>`
}


// 段落  增加左右 padding   字体大小  很高
rendererMD.paragraph = function (text) {
    let parsedText = marked.parseInline(text.text);
    return `<p style="${stylesObj.p} ">${parsedText}</p>`
}


// 标题计数器
let heading1Count = 0;
let heading2Count = 0;
let totalHeadings = 0;

// 计算总一级标题数量（在渲染之前进行预处理）
function calculateTotalHeadings(markdown) {
    const headingRegex = /^(#{2})\s/;  // 匹配 Markdown 中的标题 (以 # 开头的行)
    const lines = markdown.split('\n');
    totalHeadings = lines.filter(line => headingRegex.test(line)).length;
}

// 通过自定义 render 方法修改标题的渲染方式
const originalHeading = rendererMD.heading;

// 重写 heading 方法
rendererMD.heading = function (text) {
    // 增加标题计数
    console.log(text);
    let level = text.depth
    // 判断标题的等级
    if (level === 2) {
        // 如果是第一级标题，则重置计数器
        heading1Count++;
        heading2Count = 0;
    } else if (level === 3) {
        heading2Count++;
    }

    // 计算当前进度
    const progress = (heading1Count / totalHeadings) * 100;

    // 生成进度条
    const progressBar = generateProgressBar(progress, level);

    let headingHTML = '';
    // 生成原本的标题 HTML
    headingHTML = `<h${level} style="${stylesObj.head}   font-weight: bold; margin: 10px 0;">${text.text}</h${level}>`

    // 一级标题和二级标题有所区别
    if (level === 2) {
        headingHTML = `<h${level} style="${stylesObj.head} ${stylesObj.head1}  font-weight: bold; margin: 10px 0;">${text.text}</h${level}>`


        // 在第一级标题前添加进度条 一级标题序号
        return `<span style="${stylesObj.h1_order}"> ${heading1Count} </span>` + progressBar + headingHTML;
    } else if (level === 3) {
        // 在二级标题上添加渐变背景
        headingHTML = `<h${level} style="${stylesObj.head} ${stylesObj.head2}  font-weight: bold; margin: 10px 0;">${text.text}</h${level}>`

        // 进行二级标题的操作

        // 判断是否有一级标题
        if (heading1Count > 0) {
            return `<span style="${stylesObj.h2_order}"> ${heading1Count}.${heading2Count} </span>` + progressBar + headingHTML;
        } else {
            return `<span style="${stylesObj.h2_order}"> ${heading2Count} </span>` + progressBar + headingHTML;
        }

    }

    return headingHTML;
};

// 创建进度条


function generateProgressBar(progress, level) {
    // 确保进度值在0到100之间
    progress = Math.min(Math.max(progress, 0), 100);

    if (level === 2) {
        return `<h2 style="${stylesObj.progress}display: block;  background: linear-gradient(to right, ${theme.barMain_color} ${progress}%, ${theme.barInner_color} 0%)"></h2>`;

    } else if (level === 3) {
        return `<h2 style="${stylesObj.progress2}display: block;  background: linear-gradient(to right, ${theme.bar2Main_color} 40%, ${theme.bar2Inner_color} 50%)"></h2>`;

    }

}


// 代码块

marked.setOptions({renderer: rendererMD})


// 初始化 EasyMDE Markdown 编辑器
const editor = new EasyMDE({
    element: document.getElementById("editor"), toolbar: ['heading-1',  // 一级标题
        'heading-2', // 二级标题
        'bold', // 粗体
        'italic', // 斜体
        'unordered-list', // 无序列表
        'ordered-list', // 有序列表
        'link', // 链接
        '|', // 分隔线
        'preview', // 预览
        'code', // 代码
        'quote', // 引用
        'horizontal-rule', // 分隔线
        'image', // 图片
        'table', // 表格


    ] // 配置菜单栏
    , // 配置字体大小
    fontSizes: ["12px", "14px", "16px", "18px", "20px", "24px"], // 关闭语法检测
    spellChecker: false, //底部栏 字数
    status: ["autosave", "lines", "words", "cursor", "history"],
});


editor.value(defaultContent)

// 配置菜单栏

let styleBar = ` <style>
 .father::-webkit-scrollbar {
      width: 10px; /* 设置滚动条的宽度 */
      height: 12px; /* 设置水平滚动条的高度 */
    }
    .father::-webkit-scrollbar-button {
      display: none; /* 隐藏滚动条的箭头 */
    }
    /* 设置滚动条轨道 */
    .father::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 10px;
    }

    /* 设置滑块（圆点部分） */
    .father::-webkit-scrollbar-thumb {
      background: ${theme.paper_border_color} !important;
      border-radius: 10px;
      height: 20px;
    }
   
    /* 鼠标悬停时，滑块变色 */
    .father::-webkit-scrollbar-thumb:hover {
      background: #555;
    }
</style>
    
    `


// 将 Markdown 转换为 HTML
function convertToHtml() {
    const markdownContent = editor.value();

    let Time = getReadTime(markdownContent.trim(), 500);

    console.log(markdownContent);

    // marked 自定义解析规则

    // 添加自定义渲染
    // 计算 总标题数  每次计算之前需要重置一下
    heading1Count = 0;
    heading2Count = 0;
    totalHeadings = 0;
    calculateTotalHeadings(markdownContent);


    let htmlContent = marked.parse(markdownContent);  // 使用 marked.js 进行转换

    // 然后 要将html 进行一系列的处理，比如添加一些样式，或者将一些特殊的标签进行替换  在头部加入 作者头像

    htmlContent = dataProcessing(htmlContent, Time);

    // 将 HTML 显示在 wangEditor 中
    editor2.txt.html(htmlContent);
}

let Script = `

`

// 调用 convertToHtml() 函数
// 数据处理 添加一些样式 等
// 切记 ！！！！！！！！ 不要有一些额外的空格  这很重要
function dataProcessing(htmlContent, time) {
    // 1. 添加作者头像到 HTML 内容顶部
    const authorAvatar = `
<section class="atc_top" style="${stylesObj.atc_top}">
    <section class="left" style="${stylesObj.act_left}" >
        <section class="avatar" style="${stylesObj.avatar}">
        </section><span class="authorName" style="${stylesObj.authorName}">${author}</span>
    </section>
    <section class="line" style="${stylesObj.act_line}">
    </section>
    <section class="right" style="${stylesObj.act_right}">
          <span class="r1">读完需要</span>
        <section class="r2" style="${stylesObj.act_r_r2}">
                <span class="r_time" style="${stylesObj.act_r_r2_time}" >${time}</span>
            <span class="r2_text">分钟</span>
        </section><span class="r3" style="${stylesObj.act_r_r3_text}">速读仅需${time}分钟</span>
</section>
</section>`;


    // 2. 将头像与 HTML 内容合并

    // 3. 添加 section 标签并设置样式  标签与内容之间不要有空格 有空格会导致样式失效
    //是否显示时间模块
    if (time_show == 1) {
        htmlContent = `<section style="${stylesObj.artcle_bg}">${authorAvatar} ${htmlContent} ${styleBar}</section>`;
    } else {
        htmlContent = `<section style="${stylesObj.artcle_bg}">${htmlContent} ${styleBar}</section>`;
    }

    // 返回处理后的内容
    return Script + htmlContent;
}

// 初始化 wangEditor 编辑器
const editor2 = new wangEditor('#result');
editor2.config.menus = [];
editor2.create();

// 复制 按钮
const clipboard = async (html) => {

    await navigator.clipboard.write([new window.ClipboardItem({
        'text/html': new Blob([html], {type: 'text/html'}),
    }),]);

    window.alert('已复制到剪贴板');
};

// 复制按钮
const copyButton = document.getElementById('copy');
copyButton.addEventListener('click', () => {


    let htmlContent = editor2.txt.html();
    // 进行处理 去除标签之间多余的空格
    htmlContent = htmlContent.replace(/>\s+</g, '><').replace(/[\r\n]+/g, ''); // 去除换行符

    clipboard(htmlContent);

});


//  复制到 md编辑器中
function copyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
}

const copyButton1 = document.getElementById('copy1');
copyButton1.addEventListener('click', () => {


    let htmlContent = editor2.txt.html();


    // 进行处理 去除标签之间多余的空格
    htmlContent = htmlContent.replace(/>\s+</g, '><').replace(/[\r\n]+/g, ''); // 去除换行符
    // 提示
    al = `<div>将下方的代码复制进去</div> \n \n `

    copyToClipboard(al + htmlContent);
});


convertToHtml();

//     头像上传 转储base64
function handleFileSelect(evt) {
    let files = evt.target.files;
    let file = files[0];
    let reader = new FileReader();
    let T = window
    reader.onload = function (event) {
        var base64 = event.target.result;
        avatar = base64;
        T.alert(1)
        $('#avatar').value = base64;
        convertToHtml();
    }

}

function readFile() {
    var file = this.files[0];
    if (!/image\/\w+/.test(file.type)) {
        alert("请确保文件为图像类型");
        return false;
    }
    var reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = function () {
        avatar_img = this.result;
        getStyles();
        console.log("........................")
    }
}

document.getElementById('file').addEventListener('change', readFile, false);


//计算阅读时间的函数 传入 str num 每分钟阅读的字数
function getReadTime(str, num) {
    let len = str.length; // 不使用
    let lentag = $("span.words");
    console.log(lentag.text())
    // 获取他的自定义data-keystrokes属性
    len = lentag.text() || 100;
    let time = Math.ceil(len / num);
    return time; // 返回计算出的时间
}
