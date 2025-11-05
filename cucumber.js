
const options = [
  '--require-module ts-node/register',
  '--require src/features/support/**/*.ts',
  '--require src/features/steps/**/*.ts',
  '--require src/pages/**/*.ts',
  '--format progress',
].join(' ');

const features = ['src/features/', options].join(' ');

module.exports = {
  default: features,
};
