const {Telegraf}=require('telegraf')
const callai=require('./gemini')
let dotenv=require('dotenv')
const { message } = require('telegraf/filters')
dotenv.config()
let bot=new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply('Hi,there  im a SECE counsellor bot')
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation(10.82696,77.0601)
})

bot.on('text',async (ctx)=>{
 let response=await callai(ctx.message.text);
ctx.reply(response)
})


bot.launch();   
console.log("bot started")