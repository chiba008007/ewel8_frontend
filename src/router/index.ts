import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import { useStoreUser } from "../store/user";
import HomeView from "../views/HomeView.vue";
import BlankView from "../views/BlankView.vue";
import LoginView from "../views/LoginView.vue";
import PasswordReminderView from "../views/PasswordReminderView.vue";
import passwordResetView from "../views/passwordResetView.vue";
import ListView from "../views/ListView.vue";
import licenseView from "../views/licenseView.vue";
import partnerRegistView from "../views/partnerRegistView.vue";
import partnerEditView from "../views/partnerEditView.vue";
import testExecView from "../views/testExecView.vue";
import addPartner from "../views/addPartnerView.vue";
import searchExam from "../views/searchExam.vue";
import searchExamlog from "../views/searchExamlog.vue";
import searchPdflog from "../views/searchPdflog.vue";
import examRowData from "../views/examRowData.vue";
import invoiceView from "../views/invoiceView.vue";
import invoiceSetView from "../views/invoiceSetView.vue";
import customerList from "../views/customerListView.vue";
import noneView from "../views/noneView.vue";
import customerAdd from "../views/customerAdd.vue";
import customerEdit from "../views/customerEdit.vue";
import customerDelete from "../views/customerDelete.vue";
import pdflogoView from "../views/pdflogoView.vue";
import uploadView from "../views/uploadView.vue";
import ErrorView from "../views/errorView.vue";
import ExamView from "../views/examinate/ExamView.vue";
import ExamProfileView from "../views/examinate/ProfileView.vue";
import ExamChecConfirmkView from "../views/examinate/CheckConfirmView.vue";
import ExamCheckView from "../views/examinate/CheckView.vue";
import ExamBrowserUpdateHelpView from "../views/examinate/BrowsserUpdateHelpView.vue";
import ExamListView from "../views/examinate/ExamListView.vue";
import NotFoundView from "../views/NotFoundView.vue";
import testListView from "../views/testListView.vue";
import testListDownloadView from "../views/testListDownloadView.vue";
import weightMaster from "../views/weightMaster.vue";
import weightMasterSet from "../views/weightMasterSet.vue";
import testAddView from "../views/testAddView.vue";
import informationView from "../views/informationView.vue";
import informationNewView from "../views/informationNewView.vue";
import examloginhistoryView from "../views/examloginhistoryView.vue";
import adminloginhistoryView from "../views/adminloginhistoryView.vue";
import pdfoutputlogView from "../views/pdfoutputlogView.vue";
import testDeleteView from "../views/testDeleteView.vue";
import testQrView from "../views/testQrView.vue";
import testExamListView from "../views/testExamListView.vue";
import testExamEditView from "../views/testExamEditView.vue";
import csvuploadView from "../views/csvuploadView.vue";
import pdfdownloadView from "../views/pdfdownloadView.vue";
import ExamVfjGuide from "../views/examinate/VFJ/ExamGuide.vue";
import ExamVFJTake from "../views/examinate/VFJ/ExamTake.vue";
import ExamVFJTakeFin from "../views/examinate/VFJ/ExamTakeFin.vue";
import ExamBaj3Guide from "../views/examinate/BAJ3/ExamGuide.vue";
import ExamBaj3Take from "../views/examinate/BAJ3/ExamTake.vue";
import ExamBaj3TakeFin from "../views/examinate/BAJ3/ExamTakeFin.vue";
import ExamBaj4Guide from "../views/examinate/BAJ4/ExamGuide.vue";
import ExamBaj4Take from "../views/examinate/BAJ4/ExamTake.vue";
import ExamBaj4TakeFin from "../views/examinate/BAJ4/ExamTakeFin.vue";
import ExamPfsGuide from "../views/examinate/PFS/ExamGuide.vue";
import ExamPfsTake from "../views/examinate/PFS/ExamTake.vue";
import ExamPfsTakeFin from "../views/examinate/PFS/ExamTakeFin.vue";
import ExamBEAGuide from "../views/examinate/BEA/ExamGuide.vue";
import ExamBEATake from "../views/examinate/BEA/ExamTake.vue";
import ExamBEATakeFin from "../views/examinate/BEA/ExamTakeFin.vue";
import ExamEAIbGuide from "../views/examinate/EAIb/ExamGuide.vue";
import ExamEAIbTake from "../views/examinate/EAIb/ExamTake.vue";
import ExamEAIbTakeFin from "../views/examinate/EAIb/ExamTakeFin.vue";
import ExamEAIaGuide from "../views/examinate/EAIa/ExamGuide.vue";
import ExamEAIaTake from "../views/examinate/EAIa/ExamTake.vue";
import ExamEAIaTakeFin from "../views/examinate/EAIa/ExamTakeFin.vue";
import AdminPageLogService from "@/services/AdminPageLogService";
import UserApiService from "@/services/UserApiService";

const hostname = location.hostname;
//const isTestSite = hostname === "test.v-gate.jp";
//const isTestSite = hostname === "localhost";
const isTestSite = hostname === "test.v-gate.jp" || hostname === "localhost";

const routes: Array<RouteRecordRaw> = [
  ...(isTestSite
    ? [
        {
          path: "/",
          redirect: "/exam",
        },
        {
          path: "/exam",
          name: "exam",
          component: ExamView,
        },
      ]
    : [
        {
          path: "/",
          name: "BlankView",
          component: BlankView,
        },
      ]),

  {
    path: "/home",
    name: "Home",
    component: HomeView,
    meta: { requiresAuth: true },
  },
  {
    path: "/list",
    name: "List",
    component: ListView,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "ListView",
    },
  },
  {
    path: "/partnerRegist",
    name: "partnerRegist",
    component: partnerRegistView,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "addPartner",
    },
  },
  {
    path: "/searchExamlog",
    name: "searchExamlog",
    component: searchExamlog,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "searchExamlog",
    },
  },
  {
    path: "/searchPdflog",
    name: "searchPdflog",
    component: searchPdflog,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "searchPdflog",
    },
  },
  {
    path: "/examRowData",
    name: "examRowData",
    component: examRowData,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "examRowData",
    },
  },
  {
    path: "/invoiceView",
    name: "invoiceView",
    component: invoiceView,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "billRowData",
    },
  },
  {
    path: "/invoiceView/set/:id?",
    name: "invoiceSetView",
    component: invoiceSetView,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "invoiceSetView",
    },
  },
  {
    path: "/license/",
    name: "licenseView",
    component: licenseView,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "licenseView",
    },
  },
  {
    path: "/information/",
    name: "information",
    component: informationView,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "informationData",
    },
  },
  {
    path: "/information/new/:id?",
    name: "informationNew",
    component: informationNewView,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "informationData",
    },
  },
  {
    path: "/examloginhistory/",
    name: "examloginhistory",
    component: examloginhistoryView,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "examLiginHistory",
    },
  },
  {
    path: "/adminloginhistory/",
    name: "adminloginhistory",
    component: adminloginhistoryView,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "adminLoginHistory",
    },
  },
  {
    path: "/pdfoutputlog/",
    name: "pdfoutputlog",
    component: pdfoutputlogView,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
      titleKey: "pdfoutputlog",
    },
  },

  {
    path: "/partnerEdit/:id",
    name: "partnerEdit",
    component: partnerEditView,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin", "partner"], // 管理者のみ
      partnercheck: true,
      titleKey: "partnerEdit",
    },
  },
  {
    path: "/addPartner",
    name: "addPartner",
    component: addPartner,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
      allowedRoles: ["admin"], // 管理者のみ
    },
  },
  {
    path: "/editPartner/:id",
    name: "editPartner",
    component: addPartner,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
    },
  },
  {
    path: "/searchExam",
    name: "searchExam",
    component: searchExam,
    meta: {
      requiresAuth: true, // ログインしないと入れないページ
    },
  },
  {
    path: "/login",
    name: "Login",
    component: LoginView,
  },
  {
    path: "/password-reminder",
    name: "passwordReminder",
    component: PasswordReminderView,
  },
  {
    path: "/password-reset",
    name: "passwordReset",
    component: passwordResetView,
  },
  {
    path: "/about",
    name: "about",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "about" */ "../views/AboutView.vue"),
  },
  {
    path: "/error",
    name: "error",
    component: ErrorView,
  },

  // 企業画面
  {
    path: "/customerList/:id",
    name: "customerList",
    component: customerList,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "partner"],
      partnercheck: true,
    },
  },
  {
    path: "/customerAdd/:id",
    name: "customerAdd",
    component: customerAdd,
    meta: {
      allowedRoles: ["admin", "partner"],
      requiresAuth: true,
      partnercheck: true,
    },
  },
  {
    path: "/customerDown/:id",
    name: "customerDown",
    component: testListDownloadView,
    meta: {
      allowedRoles: ["admin", "partner"],
      requiresAuth: true,
      partnercheck: true,
    },
  },
  {
    path: "/pdflogo/:id",
    name: "pdflogo",
    component: pdflogoView,
    meta: {
      allowedRoles: ["admin", "partner"],
      requiresAuth: true,
      partnercheck: true,
    },
  },
  {
    path: "/testExec/:id",
    name: "testExec",
    component: testExecView,
    meta: {
      allowedRoles: ["admin", "partner"],
      requiresAuth: true,
      partnercheck: true,
    },
  },
  {
    path: "/none/:id",
    name: "none",
    component: noneView,
    meta: {
      allowedRoles: ["admin", "partner"],
      requiresAuth: true,
      partnercheck: true,
    },
  },
  {
    path: "/customerEdit/edit/:id/:editid?/:typeString?",
    name: "customerEdit",
    component: customerEdit,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "partner", "customer"],
      partnercheck: true,
      customerAccessCheck: true,
    },
  },
  {
    path: "/customerDelete/delete/:id/:editid?/:typeString?",
    name: "customerDelete",
    component: customerDelete,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin"],
      partnercheck: true,
    },
  },
  {
    path: "/uploadView/:id/:editid?",
    name: "uploadView",
    component: uploadView,
    meta: {
      requiresAuth: true,
      partnercheck: true,
      allowedRoles: ["admin", "partner"],
    },
  },
  // 検査一覧用
  {
    path: "/testLists/:id",
    name: "testLists",
    component: testListView,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "partner", "customer"],
      customerAccessCheck: true,
    },
  },
  // 検査一覧用ダウンロード
  {
    path: "/testLists/:id/download",
    name: "testListsDownload",
    component: testListDownloadView,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "partner", "customer"],
      customerAccessCheck: true,
    },
  },
  // 重み付けマスタ
  {
    path: "/weightMaster/:id",
    name: "weightMaster",
    component: weightMaster,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "partner"],
      customerAccessCheck: true,
    },
  },
  {
    path: "/weightMaster/:id/:pattern/:weightid",
    name: "weightMasterEdit",
    component: weightMasterSet,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "partner"],
      customerAccessCheck: true,
    },
  },
  {
    path: "/weightMaster/set/:id",
    name: "weightMasterSet",
    component: weightMasterSet,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "partner"],
      customerAccessCheck: true,
    },
  },
  {
    path: "/testAdd/:id",
    name: "testAdd",
    component: testAddView,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "partner"],
      customerAccessCheck: true,
    },
  },
  {
    path: "/testEdit/:id/edit/:edit_id",
    name: "testEdit",
    component: testAddView,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "partner"],
      customerAccessCheck: true,
    },
  },
  {
    path: "/testDelete/:id/delete/:edit_id",
    name: "testDelete",
    component: testDeleteView,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin"],
      customerAccessCheck: true,
    },
  },
  {
    path: "/testCopy/:id/copy/:edit_id",
    name: "testCopy",
    component: testAddView,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin"],
      customerAccessCheck: true,
    },
  },
  {
    path: "/testQr/:id/test/:testid",
    name: "testQr",
    component: testQrView,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "customer"],
      customerAccessCheck: true,
    },
  },
  {
    path: "/testExamList/:id/test/:testid",
    name: "testExamList",
    component: testExamListView,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "customer"],
      customerAccessCheck: true,
    },
  },
  {
    path: "/testExamEdit/:id/test/:testid/exam/:exam_id",
    name: "testExamEdit",
    component: testExamEditView,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "customer"],
      customerAccessCheck: true,
    },
  },
  // CSVアップロード
  {
    path: "/testExamList/:id/test/:testid/csvupload",
    name: "testExamListCsvupload",
    component: csvuploadView,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "customer"],
      customerAccessCheck: true,
    },
  },
  // PDF一括ダウンロード
  {
    path: "/testExamList/:id/test/:testid/pdf",
    name: "testExamListPdf",
    component: pdfdownloadView,
    meta: {
      requiresAuth: true,
      allowedRoles: ["admin", "customer"],
      customerAccessCheck: true,
    },
  },

  // 受検用

  {
    path: "/exam/profile",
    name: "examProfile",
    component: ExamProfileView,
  },
  {
    path: "/exam/checkConfirm",
    name: "examCheckConfirm",
    component: ExamChecConfirmkView,
  },
  {
    path: "/exam/check",
    name: "examCheck",
    component: ExamCheckView,
  },
  {
    path: "/exam/browserUpdateHelp",
    name: "examBrowserUpdateHelp",
    component: ExamBrowserUpdateHelpView,
  },
  {
    path: "/exam/list",
    name: "examList",
    component: ExamListView,
  },
  // VFJ検査
  {
    path: "/exam/vfj/:testparts_id/guide",
    name: "examVfjGuide",
    component: ExamVfjGuide,
  },
  {
    path: "/exam/vfj/:testparts_id/page/:page/take",
    name: "examVFJTake",
    component: ExamVFJTake,
  },
  {
    path: "/exam/vfj/:testparts_id/page/fin/take",
    name: "ExamVFJTakeFin",
    component: ExamVFJTakeFin,
  },
  // BAJ3検査
  {
    path: "/exam/baj3/:testparts_id/guide",
    name: "examBaj3Guide",
    component: ExamBaj3Guide,
  },
  {
    path: "/exam/baj3/:testparts_id/page/:page/take",
    name: "examBaj3Take",
    component: ExamBaj3Take,
  },
  {
    path: "/exam/baj3/:testparts_id/page/fin/take",
    name: "ExamBaj3TakeFin",
    component: ExamBaj3TakeFin,
  },
  // BAJ4検査(検査Ⅱ)
  {
    path: "/exam/baj4/:testparts_id/guide",
    name: "examBaj4Guide",
    component: ExamBaj4Guide,
  },
  {
    path: "/exam/baj4/:testparts_id/page/:page/take",
    name: "examBaj4Take",
    component: ExamBaj4Take,
  },
  {
    path: "/exam/baj4/:testparts_id/page/fin/take",
    name: "ExamBaj4TakeFin",
    component: ExamBaj4TakeFin,
  },

  // PFS検査
  {
    path: "/exam/pfs/:testparts_id/guide",
    name: "examPfsGuide",
    component: ExamPfsGuide,
  },
  {
    path: "/exam/pfs/:testparts_id/page/:page/take",
    name: "examPfsTake",
    component: ExamPfsTake,
  },
  {
    path: "/exam/pfs/:testparts_id/page/fin/take",
    name: "ExamPfsTakeFin",
    component: ExamPfsTakeFin,
  },
  // BEA検査
  {
    path: "/exam/bea/:testparts_id/guide",
    name: "examBEAGuide",
    component: ExamBEAGuide,
  },
  {
    path: "/exam/bea/:testparts_id/page/:page/take",
    name: "examBEATake",
    component: ExamBEATake,
  },
  {
    path: "/exam/bea/:testparts_id/page/fin/take",
    name: "ExamBEATakeFin",
    component: ExamBEATakeFin,
  },

  // 検査IB
  {
    path: "/exam/EAIb/:testparts_id/guide",
    name: "examEAIbGuide",
    component: ExamEAIbGuide,
  },
  {
    path: "/exam/EAIb/:testparts_id/page/:page/take",
    name: "examEAIbTake",
    component: ExamEAIbTake,
  },
  {
    path: "/exam/EAIb/:testparts_id/page/fin/take",
    name: "ExamEAIbTakeFin",
    component: ExamEAIbTakeFin,
  },

  // 検査Ia
  {
    path: "/exam/EAIa/:testparts_id/guide",
    name: "examEAIaGuide",
    component: ExamEAIaGuide,
  },
  {
    path: "/exam/EAIa/:testparts_id/page/:page/take",
    name: "examEAIaTake",
    component: ExamEAIaTake,
  },
  {
    path: "/exam/EAIa/:testparts_id/page/fin/take",
    name: "ExamEAIaTakeFin",
    component: ExamEAIaTakeFin,
  },

  {
    path: "/:pathMatch(.*)*",
    name: "notFound",
    component: NotFoundView,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: function (to, from, savedPosition) {
    document.getElementById("app")?.scrollIntoView();
  },
});

router.afterEach((to, from) => {
  const store = useStoreUser();

  console.log("アクセスログ確認", {
    path: to.fullPath,
    isLogin: store.isLogin,
  });

  const isExamPage = to.path.startsWith("/exam/");

  if (!store.isLogin && !isExamPage) return;

  const key = to.meta.titleKey as string;
  const title = store.getTitle(key);

  const data = {
    path: to.fullPath,
    route_name: to.name,
    title: title,
    params: to.params,
  };
  if (isExamPage) {
    AdminPageLogService.setExamPageLog(data);
  } else {
    AdminPageLogService.setPageLog(data);
  }
});

router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);

  const user = useStoreUser();
  const isLogin = user.isLogin;

  if (requiresAuth && !isLogin) {
    return next({
      path: "/login",
      query: { redirect: to.fullPath },
    });
  }

  if (requiresAuth) {
    const userType = (user.userdata as any)?.type;
    const allowedRoles = to.meta.allowedRoles as string[] | undefined;
    const partnercheck = to.meta.partnercheck as boolean;

    if (allowedRoles && !allowedRoles.includes(userType)) {
      return next("/error");
    }

    if (
      partnercheck &&
      !to.params.typeString &&
      userType === "partner" &&
      user.userdata.id != to.params.id
    ) {
      return next("/error");
    }

    if (to.meta.customerAccessCheck) {
      const customerId =
        to.name === "customerEdit" ? to.params.editid : to.params.id;

      if (!customerId) {
        return next("/error");
      }

      try {
        const res = await UserApiService.checkCustomerAccess({
          user_id: String(customerId),
        });

        if (res.data?.allowed !== true) {
          return next("/error");
        }
      } catch (e) {
        console.error("権限確認エラー", e);
        return next("/error");
      }
    }
  }

  return next();
});
export default router;
