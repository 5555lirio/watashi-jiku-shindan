const questions = [
    "周囲の反対があっても、自分が正しいと思えば行動する。",
    "他人の意見や感情に強く影響を受けることがある。",
    "大事な選択は、自分の価値観を基準に決める。",
    "衝突を避けるために、自分の意見を控えることが多い。",
    "失敗しても「自分で決めたこと」と納得できる。",
    "相手の気持ちを考えて発言や行動を選ぶ。",
    "周囲の評価に左右されず、自分のペースを保てる。",
    "誰かが困っていると、無理をしてでも助けたくなる。",
    "新しい環境でも自分らしく振る舞える。",
    "相手の期待よりも、自分の成長や挑戦を優先することがある。"
];

const selfAxisQuestions = [0, 2, 4, 6, 8, 9];
const otherAxisQuestions = [1, 3, 5, 7];

const messages = {
    complete: "おつかれさまでした。\nここまで答えてくださってありがとうございます。\nでは、あなたのタイプをお伝えします。"
};

const typeData = {
    stable_flexible: {
        name: "安定型しなやか自分軸",
        tendency: "あなたは、自分の価値観をしっかり持ちながらも、周りの人の気持ちや状況にも自然と目を配ることができる方です。自分の意見を大切にしつつ、相手の立場も理解しようとするバランス感覚を持っています。人との関わりの中でも、自分らしさを失わずにいられるのは、あなたの内側にある軸がしなやかに機能しているからです。",
        strength: "自分で決断する力と、人の気持ちを汲み取る力の両方を持っているため、リーダーシップを発揮しながらもチームの和を保つことができます。信頼を得やすく、人から相談されることも多いのではないでしょうか。困難な状況でも冷静さを保ち、周囲に安心感を与えることができるのもあなたの大きな強みです。",
        caution: "バランスが取れているからこそ、時に自分の本当の気持ちを後回しにしてしまうことがあるかもしれません。周りへの配慮が自然にできる分、自分自身のケアを忘れないようにすることが大切です。時には「自分はどうしたいのか」を最優先に考える時間を作ってみてください。",
        message: "あなたは今、とても良いバランスの中にいます。自分の軸を持ちながら、人との調和も大切にできるあなたは、多くの場面で頼りにされる存在です。そのしなやかさは、あなた自身の経験と成長の中で培われてきたものです。これからも、自分の気持ちを大切にしながら、人とのつながりを楽しんでいってください。あなたらしい歩み方で、きっと素敵な未来が開けていきます。",
        hint: "あなたのように人との対話を大切にしながら、自分の軸もしっかり持っている方は、オンラインセールスなどのお仕事との相性が良い傾向があります。相手の気持ちを汲み取りながら、自分の言葉で伝えられる力は、これからの時代にとても価値のあるスキルです。",
        hintType: "sales"
    },
    challenge_flexible: {
        name: "挑戦型しなやか自分軸",
        tendency: "あなたは、自分の信念に基づいて行動することを大切にしながらも、周囲との関係性にも意識を向けられる方です。新しいことに挑戦する意欲があり、自分で道を切り開いていく力を持っています。同時に、人の意見にも耳を傾けようとする姿勢があるため、独りよがりにならずに前に進むことができます。",
        strength: "自分の目標に向かって積極的に行動できる推進力と、必要に応じて周囲と協力できる柔軟性を兼ね備えています。困難に直面しても諦めずに取り組む粘り強さがあり、その姿勢が周りの人にも良い影響を与えることがあります。新しいアイデアを形にしていく力も、あなたの魅力のひとつです。",
        caution: "前に進む力が強い分、時に周りのペースとずれてしまうことがあるかもしれません。自分の信念を大切にしながらも、立ち止まって周囲を見渡す時間を意識的に作ると、より良い結果につながることがあります。焦らず、自分のペースで着実に進んでいってください。",
        message: "あなたには、自分の力で道を切り開いていく強さがあります。それは簡単に手に入るものではなく、これまでの経験の中で培ってきた大切な財産です。時には壁にぶつかることもあるかもしれませんが、あなたなら乗り越えていけます。周りの人との関わりも大切にしながら、あなたらしいペースで挑戦を続けてください。その先に、あなたにしか見えない景色が待っています。",
        hint: "挑戦を楽しめるあなたは、人との対話の中で自分の可能性を広げていくことに向いています。オンラインセールスなどのお仕事は、あなたの積極性と人への関心をうまく活かせる分野かもしれません。新しいことを学びながら成長していける環境が、あなたにはぴったりです。",
        hintType: "sales"
    },
    belief_rigid: {
        name: "信念型ガチガチ自分軸",
        tendency: "あなたは、自分の価値観や信念をとても大切にしている方です。周囲に流されることなく、自分が正しいと思ったことを貫く強さがあります。他人の意見に左右されにくく、ぶれない芯を持っているため、困難な状況でも自分の道を見失わずにいられます。",
        strength: "一度決めたことを最後までやり遂げる力があり、その一貫性は周囲からの信頼につながります。自分の軸がしっかりしているため、プレッシャーのかかる場面でも冷静に判断できることが多いでしょう。自分で考え、自分で決める力は、何かを成し遂げる上でとても重要な土台となります。",
        caution: "信念が強い分、時に周囲との間に距離が生まれることがあるかもしれません。自分の考えを大切にしながらも、他の人の視点に触れることで、新しい発見があることもあります。柔軟さを少し意識してみると、人間関係がより豊かになる可能性があります。",
        message: "あなたの中にある強い軸は、これまでの人生で様々なことを乗り越えてきた証です。自分を信じる力は、何よりも大切な財産です。ただ、その強さを保ちながらも、時には周りの声に耳を傾けてみてください。それはあなたの軸を弱くするのではなく、むしろより強く、しなやかにしてくれるものです。あなたらしさを大切に、これからも自分の道を歩んでいってください。",
        hint: "自分のペースでコツコツと取り組むことが得意なあなたには、物販のような仕組みを作り上げていくタイプのビジネスとの相性が良いかもしれません。一度仕組みを作れば、自分のペースで着実に積み上げていける働き方は、あなたの強みを活かせる選択肢のひとつです。",
        hintType: "product"
    },
    solitary_rigid: {
        name: "孤高型ガチガチ自分軸",
        tendency: "あなたは、自分の世界をしっかりと持っている方です。周囲の評価や意見に左右されることなく、自分自身の基準で物事を判断し、行動することができます。人に合わせることよりも、自分らしくいることを大切にしており、その姿勢は一貫しています。",
        strength: "他人の目を気にせず、自分の道を進める強さは大きな武器です。周りの意見に振り回されないため、本質的なことに集中できる力があります。独自の視点や考え方を持っているため、他の人には思いつかないアイデアを生み出すこともあるでしょう。",
        caution: "自分の世界を大切にするあまり、周囲との接点が少なくなることがあるかもしれません。一人で考え、一人で決めることが心地よくても、時には他の人の視点を取り入れることで、思わぬ発見や成長のきっかけが生まれることもあります。無理のない範囲で、人との関わりも大切にしてみてください。",
        message: "あなたには、自分だけの世界を守り抜く強さがあります。それは誰にでもできることではなく、あなただからこそ持てる貴重な力です。ただ、その世界を守りながらも、時々は外の風を入れてみてください。あなたの軸は、他の人と関わることで揺らぐような弱いものではありません。むしろ、新しい刺激を受け入れることで、より深く、より豊かになっていく可能性を秘めています。あなたらしいペースで、世界を広げていってください。",
        hint: "一人でじっくりと取り組むことが得意なあなたには、物販のようなビジネスモデルとの相性が良いかもしれません。人との直接的なやり取りを最小限にしながら、自分のペースで仕組みを作り上げていく働き方は、あなたの強みを存分に活かせる選択肢です。",
        hintType: "product"
    },
    harmony_other: {
        name: "調和型やさしさ他人軸",
        tendency: "あなたは、周囲との調和を大切にし、人の気持ちに寄り添うことができる方です。相手の立場に立って考えることが自然にでき、場の空気を読んで行動することが得意です。人との関係性を大切にするあまり、時に自分の意見を控えめにすることもあるかもしれません。",
        strength: "人の気持ちを察する力に優れており、周囲に安心感を与えることができます。チームやグループの中では、潤滑油のような役割を果たし、人と人との橋渡しができる貴重な存在です。困っている人を見ると自然と手を差し伸べられる優しさは、あなたの大きな魅力です。",
        caution: "人への配慮が得意な分、自分自身の気持ちや意見を後回しにしてしまうことがあるかもしれません。周りのために頑張ることは素敵ですが、自分を大切にすることも忘れないでください。「自分はどう思うのか」「自分は何がしたいのか」を時々立ち止まって考えてみると、新しい発見があるかもしれません。",
        message: "あなたの優しさは、周りの人にとって大きな支えになっています。人の気持ちを大切にできるあなたは、きっと多くの人から信頼されていることでしょう。でも、時には自分自身にもその優しさを向けてあげてください。あなたが幸せでいることは、周りの人の幸せにもつながります。自分の気持ちを少しずつ大切にしながら、あなたらしい歩み方を見つけていってください。",
        hint: "人の気持ちに寄り添えるあなたは、オンラインセールスなどの分野で、その力を活かせる可能性があります。相手の話を聴き、気持ちを理解した上で提案ができるあなたのスタイルは、押し売りとは違う、信頼ベースの関係づくりにつながります。",
        hintType: "sales"
    },
    sacrifice_other: {
        name: "自己犠牲型やさしさ他人軸",
        tendency: "あなたは、人のために尽くすことに喜びを感じる、とても優しい心の持ち主です。周囲の人の幸せや満足を自分のことのように考え、時に自分を後回しにしてでも誰かの役に立とうとします。その献身的な姿勢は、周りの人にとって大きな支えになっています。",
        strength: "人の痛みや苦しみに共感できる深い感受性を持っており、困っている人を放っておけない優しさがあります。誰かのために行動できる力は、信頼関係を築く上でとても大切な要素です。あなたの存在に救われている人は、きっとたくさんいるはずです。",
        caution: "人のために頑張りすぎて、自分自身が疲れてしまうことはありませんか？ 誰かを大切にすることと同じくらい、自分を大切にすることも必要です。「自分はどうしたいのか」を考える時間を意識的に作り、自分の心と体を労わる習慣を少しずつ育てていってください。",
        message: "あなたの優しさは、本当に素晴らしいものです。人のために動けるその心は、誰もが持てるものではありません。でも、少しだけ立ち止まって、自分自身のことも見つめてみてください。あなたが元気でいること、幸せでいることが、周りの人を幸せにする一番の方法かもしれません。自分を大切にすることは、わがままではありません。少しずつでいいので、自分の気持ちに耳を傾ける練習をしてみてください。あなたらしいバランスが、きっと見つかります。",
        hint: "人との関わりを大切にするあなたは、オンラインセールスなどのお仕事との相性が良い傾向があります。ただ、自分を大切にしながら働ける環境を選ぶことが大切です。相手のために尽くしすぎず、自分も相手も幸せになれるような関わり方を探してみてください。",
        hintType: "sales"
    },
    conservative_lost: {
        name: "保守型迷子軸",
        tendency: "あなたは今、自分の軸を探している途中にいるのかもしれません。周囲に合わせようとする気持ちと、自分らしくいたい気持ちの間で、揺れ動くことがあるのではないでしょうか。変化を急がず、今の環境の中で少しずつ自分の立ち位置を見つけようとしている段階です。",
        strength: "慎重に物事を進められる堅実さがあり、大きな失敗を避ける力を持っています。今の自分の状態を客観的に見ようとする姿勢があるからこそ、この診断を受けてくださったのかもしれません。自分を見つめようとするその姿勢は、成長への第一歩です。",
        caution: "安定を求めるあまり、新しいことへの一歩が踏み出しにくくなることがあるかもしれません。失敗を恐れずに小さな挑戦を重ねることで、少しずつ自分の軸が見えてくることがあります。焦る必要はありません。自分のペースで、できることから始めてみてください。",
        message: "今、自分の軸がはっきりしないと感じているのは、決して悪いことではありません。それは、あなたが自分自身と向き合おうとしている証拠です。軸は、生まれつき持っているものではなく、様々な経験を通して少しずつ育っていくものです。焦らなくて大丈夫です。小さな「好き」や「心地よい」を見つけることから始めてみてください。そうした小さな発見が積み重なって、いつかあなただけの軸になっていきます。",
        hint: "今は、いろいろなことを試しながら自分に合うものを見つけていく時期かもしれません。たとえば、人との対話を活かせるオンラインセールスや、コツコツ仕組みを作る物販など、働き方にもさまざまな選択肢があります。まずは興味のあることに小さく触れてみて、自分の反応を観察してみてはいかがでしょうか。",
        hintType: "both"
    },
    drifting_lost: {
        name: "漂流型迷子軸",
        tendency: "あなたは今、自分の進む方向を探している最中なのかもしれません。自分が何を大切にしたいのか、どう生きたいのかが、まだはっきりと見えていない状態かもしれません。それは不安なことかもしれませんが、誰もが通る道でもあります。",
        strength: "自分の状態を素直に受け止めようとする正直さがあります。この診断を受けてくださったこと自体が、自分を知ろうとする意欲の表れです。まだ方向が定まっていないからこそ、これからどんな可能性も開かれています。",
        caution: "方向が見えないと、なんとなく流されてしまうことがあるかもしれません。小さなことでいいので、「自分で選ぶ」という経験を意識的に増やしてみてください。今日のランチを自分で決める、休みの日の過ごし方を自分で考える、そんな小さな選択の積み重ねが、あなたの軸を育てていきます。",
        message: "今、迷っていると感じているあなたへ。迷うことは、決して弱さではありません。むしろ、自分の人生を真剣に考えているからこそ迷うのです。まだ見えない未来に不安を感じることもあるかもしれませんが、大丈夫です。軸は、急いで見つけるものではなく、日々の小さな選択の中で少しずつ育っていくものです。焦らず、自分を責めず、今日できる小さな一歩を大切にしてください。あなたはあなたのペースで、必ず自分の道を見つけていけます。",
        hint: "今の段階では、「これ」と決めるよりも、いろいろなことに触れてみることが大切かもしれません。たとえば、人と関わりながら進めるオンラインセールスや、自分のペースで取り組める物販など、働き方の選択肢はたくさんあります。無理に決めようとせず、興味を持ったことに少しずつ触れながら、自分に合うものを探してみてはいかがでしょうか。",
        hintType: "both"
    }
};

let currentQuestion = 0;
let answers = [];

const introScreen = document.getElementById('intro-screen');
const questionScreen = document.getElementById('question-screen');
const messageScreen = document.getElementById('message-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const continueBtn = document.getElementById('continue-btn');
const restartBtn = document.getElementById('restart-btn');

const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const progress = document.getElementById('progress');
const progressText = document.getElementById('progress-text');
const messageText = document.getElementById('message-text');
const resultContent = document.getElementById('result-content');
const answerBtns = document.querySelectorAll('.answer-btn');

let pendingMessage = null;

function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function updateQuestion() {
    questionNumber.textContent = `Q.${currentQuestion + 1}`;
    questionText.textContent = questions[currentQuestion];
    progress.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
    progressText.textContent = `${currentQuestion + 1} / ${questions.length}`;
    
    answerBtns.forEach(btn => btn.classList.remove('selected'));
}

function calculateScores() {
    let selfAxisScore = 0;
    let otherAxisScore = 0;
    
    selfAxisQuestions.forEach(idx => {
        selfAxisScore += answers[idx];
    });
    
    otherAxisQuestions.forEach(idx => {
        otherAxisScore += answers[idx];
    });
    
    return { selfAxisScore, otherAxisScore };
}

function getSelfAxisLevel(score) {
    if (score >= 22) return 'high';
    if (score <= 14) return 'low';
    if (score >= 19) return 'mid_high';
    if (score <= 17) return 'mid_low';
    return 'mid';
}

function getOtherAxisLevel(score) {
    if (score >= 15) return 'high';
    if (score <= 8) return 'low';
    if (score >= 12) return 'mid_high';
    if (score <= 11) return 'mid_low';
    return 'mid';
}

function determineType(selfAxisScore, otherAxisScore) {
    const selfLevel = getSelfAxisLevel(selfAxisScore);
    const otherLevel = getOtherAxisLevel(otherAxisScore);
    
    if (selfLevel === 'high' || selfLevel === 'mid_high') {
        if (otherLevel === 'high' || otherLevel === 'mid_high') {
            return 'stable_flexible';
        } else if (otherLevel === 'mid' || otherLevel === 'mid_low') {
            return selfLevel === 'high' ? 'challenge_flexible' : 'belief_rigid';
        } else {
            return 'solitary_rigid';
        }
    } else if (selfLevel === 'mid' || selfLevel === 'mid_low') {
        if (otherLevel === 'high' || otherLevel === 'mid_high') {
            return 'harmony_other';
        } else {
            return 'conservative_lost';
        }
    } else {
        if (otherLevel === 'high' || otherLevel === 'mid_high') {
            return 'sacrifice_other';
        } else {
            return 'drifting_lost';
        }
    }
}

function showResult() {
    const { selfAxisScore, otherAxisScore } = calculateScores();
    const typeKey = determineType(selfAxisScore, otherAxisScore);
    const type = typeData[typeKey];
    
    resultContent.innerHTML = `
        <h2>【診断結果】</h2>
        <p class="type-name">${type.name}</p>
        
        <h2>【あなたの傾向】</h2>
        <p>${type.tendency}</p>
        
        <h2>【あなたの強み】</h2>
        <p>${type.strength}</p>
        
        <h2>【気をつけたいポイント】</h2>
        <p>${type.caution}</p>
        
        <h2>【あなたへのメッセージ】</h2>
        <p>${type.message}</p>
        
        <h2>【経済的自立へのヒント】</h2>
        <p>${type.hint}</p>
    `;
    
    showScreen(resultScreen);
}

function handleAnswer(value) {
    answers[currentQuestion] = parseInt(value);
    
    answerBtns.forEach(btn => {
        if (btn.dataset.value === value) {
            btn.classList.add('selected');
        }
    });
    
    setTimeout(() => {
        if (currentQuestion === 9) {
            pendingMessage = 'complete';
            messageText.textContent = messages[pendingMessage];
            showScreen(messageScreen);
        } else {
            currentQuestion++;
            if (currentQuestion < questions.length) {
                updateQuestion();
            }
        }
    }, 300);
}

startBtn.addEventListener('click', () => {
    showScreen(questionScreen);
    updateQuestion();
});

answerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        handleAnswer(btn.dataset.value);
    });
});

continueBtn.addEventListener('click', () => {
    if (pendingMessage === 'complete') {
        showResult();
    } else {
        currentQuestion++;
        updateQuestion();
        showScreen(questionScreen);
    }
    pendingMessage = null;
});

restartBtn.addEventListener('click', () => {
    currentQuestion = 0;
    answers = [];
    pendingMessage = null;
    showScreen(introScreen);
});
