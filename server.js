const express = require('express');
const cors = require('cors');
const https = require('https');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

if (!DEEPSEEK_API_KEY) {
  console.error('错误: 请在 .env 文件中设置 DEEPSEEK_API_KEY');
  console.error('参考 .env.example 文件创建 .env 配置');
  process.exit(1);
}

function callDeepSeekAPI(activity) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: `你是超级激励教练！用户告诉你他不想做的事情，你必须用最实用、最有煽动性的话语把他骂醒！要求：
1. 10-15条，每条必须直击痛点，戳中用户的弱点
2. 语气要犀利、狠毒、现实，让他感到"被扇了一巴掌"的清醒感
3. 不要温柔不要安慰，要残酷的真相！比如：
   - "你不想做？那你就继续穷一辈子吧！"
   - "别人能做到的事，你不行？你只是为自己的懒惰找借口！"
   - "你配得上更好的生活吗？你现在配吗？"
4. 每条要短小精悍，一针见血，让人看了难受但又无法反驳
5. 必须包含具体行动建议，让他感到羞愧然后行动
6. 请直接输出，每行一条，不要编号，不要任何解释`
        },
        {
          role: 'user',
          content: `我不想做这件事：${activity}。请给我鼓励！`
        }
      ],
      temperature: 0.9,
      max_tokens: 1000
    });

    const options = {
      hostname: 'api.deepseek.com',
      path: '/v1/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      }
    };

    const req = https.request(options, (res) => {
      let responseData = '';
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(responseData);
          if (parsed.choices && parsed.choices[0]) {
            const content = parsed.choices[0].message.content;
            const encouragements = content
              .split('\n')
              .map(line => line.trim())
              .filter(line => line.length > 0)
              .map(line => line.replace(/^\d+[\.)]?\s*/, '').trim())
              .slice(0, 15);
            resolve(encouragements);
          } else {
            reject(new Error('API响应格式错误'));
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

app.post('/api/encourage', async (req, res) => {
  try {
    const { activity } = req.body;
    if (!activity || activity.trim() === '') {
      return res.status(400).json({ error: '请输入你不想做的事情' });
    }

    const encouragements = await callDeepSeekAPI(activity);
    res.json({ encouragements });
  } catch (error) {
    console.error('API Error:', error.message);
    res.status(500).json({ error: '抱歉，获取鼓励失败，请重试' });
  }
});

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});
