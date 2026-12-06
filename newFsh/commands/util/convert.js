module.exports = {
  name: 'convert',
  slash: true,
  params: [
    {
      name: 'text',
      type: 'string',
      max: 500,
      required: true
    },
    {
      name: 'type',
      type: 'string',
      choices: [
        { name: 'Encode', value: 'encode' },
        { name: 'Decode', value: 'decode' }
      ],
      required: true
    },
    {
      name: 'with',
      type: 'string',
      choices: [
        { name: 'Binary', value: 'binary' },
        { name: 'Hexadecimal', value: 'hex' },
        { name: 'Base64', value: 'base64' }
      ],
      required: true
    }
  ],
  category: 'utility',

  async execute(message, args, fsh) {
    let inner = fsh.getInnerLocale(interaction);
    try {
      let data = await fetch(`https://api.fsh.plus/${args.with}?type=${args.type}&text=${encodeURIComponent(args.text)}`);
      data = await data.json();
    } catch (err) {
      message.reply('could not convert');
      return;
    }

    message.channel.send(`**${inner.result}}**:
\`\`\`
${data.text || data.msg}
\`\`\``)
  }
};
