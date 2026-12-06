import { useRouter } from "vue-router";
import { useStoreUser } from "@/store/user";
import { startExam } from "@/services/examBaj3Service";
import { recordExamLog } from "@/services/examLogService";
import { ExamBasePayload } from "@/types/examBaj3";
import ExamApiService from "@/services/ExamApiService";
import type { LocationQueryValue } from "vue-router";
import ExamBAJ3ApiService from "@/services/ExamBAJ3ApiService";

export const useExamBaj3 = () => {
  const router = useRouter();
  const user = useStoreUser();

  const onStart = async (
    payload: Omit<ExamBasePayload, "tokenExam">
  ): Promise<boolean> => {
    const fullPayload: ExamBasePayload = {
      ...payload,
      tokenExam: user.userTokenExam,
    };

    if (payload.page === 1 || payload.page === 5) {
      await recordExamLog({
        ...fullPayload,
        status: payload.page === 1 ? 1 : 2,
      });
    }

    const rlt = await startExam(fullPayload);

    if (rlt.data !== "success") return false;

    let resumePage = payload.page;

    // 検査開始時に保存済みの回答状況を取得
    if (payload.page === 1) {
      const res = await ExamBAJ3ApiService.getBAJ3({
        testparts_id: payload.testparts_id,
        page: 1,
      });

      resumePage = Number(res.data.allowed_page);
    }

    await router.replace({
      name: payload.page == 5 ? "ExamBaj3TakeFin" : "examBaj3Take",
      params: {
        testparts_id: payload.testparts_id,
        page: resumePage,
      },
      query: { k: payload.params },
    });

    return true;
  };

  const checkStatus = async (
    testparts_id: number | string[] | string,
    k: string | LocationQueryValue | LocationQueryValue[]
  ): Promise<void> => {
    const rlt = await ExamApiService.checkStatus({ testparts_id });

    if (rlt.data) {
      await router.push({
        name: "examList",
        query: { k },
      });
    }
  };

  return { onStart, checkStatus };
};
