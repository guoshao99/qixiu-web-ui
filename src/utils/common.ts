
/**
 * 邮箱后缀列表
 */
export const emailOptions = [
    {
      value: 'qq.com‌',
      label: 'qq.com‌',
    },
    {
      value: '163.com‌',
      label: '163.com‌',
    },
    {
      value: '126.com',
      label: '126.com',
    },
    {
      value: 'sina.com',
      label: 'sina.com',
    },
    {
      value: 'sohu.com',
      label: 'sohu.com',
    },
    {
      value: '139.com',
      label: '139.com',
    },
    {
      value: '189.com',
      label: '189.com',
    },
    {
      value: 'gmail.com',
      label: 'gmail.com',
    },
    {
      value: 'yahoo.com',
      label: 'yahoo.com',
    },
    {
      value: 'outlook.com',
      label: 'outlook.com',
    },
    {
      value: 'iCloud.com',
      label: 'iCloud.com',
    }
];

export function isWeiXin() {
  const userAgent = navigator.userAgent.toLowerCase();
  return /micromessenger/.test(userAgent);
}

export function whetherNavigate(router) {

  const currentRoute = router.currentRoute.value;

  if (router.getRoutes().length > 1) {
    if (currentRoute.path === '/login') {
      navigationToBack(router);
    } else {
      if (!currentRoute.path || currentRoute.path === 'undefined') {
        navigationToBack(router);
      } else {
        router.go(-router.getRoutes().length);
      }
    }
  } else {
    backToHome(router);
  }
}

export function navigationToBack(router) {
  if (isWeiXin()) {
    router.go(-router.getRoutes().length);
  } else {
    backToHome(router)
  }
}

export function backToHome(router) {
  router.push({ name: 'index'});
}
