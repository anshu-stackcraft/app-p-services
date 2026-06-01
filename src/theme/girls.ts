export const GirlImages = {
  main: require('../../assets/girls/girl-main.png'),
  pink: require('../../assets/girls/girl-pink.png'),
  hoodie: require('../../assets/girls/girl-hoodie.png'),
  green: require('../../assets/girls/girl-green.png'),
  otp: require('../../assets/girls/girl-otp.png'),
  call: require('../../assets/girls/girl-call.png'),
  avatar: require('../../assets/girls/girl-avatar.png'),
} as const;

export const ServiceGirlById: Record<string, number> = {
  '1': GirlImages.main,
  '2': GirlImages.green,
  '3': GirlImages.pink,
  '4': GirlImages.hoodie,
  '5': GirlImages.main,
  '6': GirlImages.call,
};
