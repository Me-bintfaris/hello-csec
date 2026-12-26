const { createApp } = require('./app');

const server = createApp().listen(process.env.PORT || 3000, () => {
  console.log('Student API listening on port ' + server.address().port);
});
