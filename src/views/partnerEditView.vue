<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import CustomerMenu from "../components/CustomerMenu.vue";
import { useRouter } from "vue-router";
import UserApiService from "@/services/UserApiService";

import addPartnerForm from "../components/addPartnerForm.vue";
import addPostCodeForm from "../components/addPostCodeForm.vue";
import { Core as YubinBangoCore } from "yubinbango-core2";
import PrefApiService from "@/services/PrefApiService";
import addPrefCodeForm from "../components/addPrefCodeForm.vue";
import ComponentButton from "../components/ButtonView.vue";
import PartnerAdmin from "../components/PartnerAdmin.vue";
import ComponentAlert from "../components/AlertView.vue";
import { requiredValue, checkPasswordEdit } from "../plugins/validate";
import { textString } from "@/plugins/const";
import pankuzuMain from "@/components/pankuzuMain.vue";
import ProgressView from "@/components/ProgressView.vue";
const router = useRouter();
const params = router.currentRoute.value.params;
const paramId = params.id;
const loadingFlag = ref(true);

const form = ref({
  password: "",
  post: "",
  post1: "",
  post2: "",
  preftext: "",
  addressText: "",
  addressText2: "",
  tel: "",
  fax: "",
  prefs: "",
  person: "",
  person_address: "",
  person_tel: "",
  person2: "",
  person_address2: "",
});

const prefs = ref();
const errorAlertFlag = ref(false);
const successAlertFlag = ref(false);
const tab = ref(0);
const userDetail = ref();

const fetchInitialData = async () => {
  try {
    loadingFlag.value = true;

    // 都道府県を取得する
    const prefRes = await PrefApiService.getPrefData();
    prefs.value = prefRes;

    // 企業詳細を取得する
    const res = await UserApiService.getPartnerDetailData({
      partnerId: String(paramId),
      type: "partner",
    });

    const entries = res?.data;
    userDetail.value = entries;

    // API値をフォームに反映する
    form.value.post = String(entries?.post_code ?? "");
    form.value.preftext =
      String(entries?.pref ?? "") === "0" ? "" : String(entries?.pref ?? "");
    form.value.addressText = String(entries?.address1 ?? "");
    form.value.addressText2 = String(entries?.address2 ?? "");
    form.value.tel = String(entries?.tel ?? "");
    form.value.fax = String(entries?.fax ?? "");
    form.value.person = String(entries?.person ?? "");
    form.value.person_address = String(entries?.person_address ?? "");
    form.value.person_tel = String(entries?.person_tel ?? "");
    form.value.person2 = String(entries?.person2 ?? "");
    form.value.person_address2 = String(entries?.person_address2 ?? "");
  } catch (e) {
    // 取得失敗時にエラー表示する
    errorAlertFlag.value = true;
  } finally {
    loadingFlag.value = false;
  }
};
// 画面表示後に初期データを取得する
onMounted(() => {
  fetchInitialData();
});

const post1 = ref("");
const post2 = ref("");
const postBlur = (e: string, type: string) => {
  if (type === "post1") post1.value = e;
  if (type === "post2") post2.value = e;
  if (post1.value && post2.value) {
    form.value.post = post1.value + "-" + post2.value;
    new YubinBangoCore(post1.value + post2.value, function (addr: any) {
      form.value.preftext = addr.region;
      form.value.addressText = addr.street;
    });
  }
};

const registButton = ref(false);

const addRegist = () => {
  errorAlertFlag.value = false;
  loadingFlag.value = true;
  var tmp = {
    id: paramId,
    password: form.value.password,
    post_code: form.value.post,
    pref:
      prefs.value.find(
        (pref: { id: string; name: string }) =>
          String(pref.id) === form.value.preftext ||
          pref.name === form.value.preftext
      )?.name ?? null,
    address1: form.value.addressText,
    address2: form.value.addressText2,
    tel: form.value.tel,
    fax: form.value.fax,
    person: form.value.person,
    person_address: form.value.person_address,
    person2: form.value.person2,
    person_address2: form.value.person_address2,
    person_tel: form.value.person_tel,
  };
  successAlertFlag.value = false;
  UserApiService.editPartner(tmp)
    .then((res) => {
      successAlertFlag.value = true;
      loadingFlag.value = false;
    })
    .catch((e) => {
      alert("edit ERROR" + e);
    });
};

const passwordInvalid = computed(
  () => checkPasswordEdit(form.value.password) !== true
);
</script>
<template>
  <ProgressView v-if="loadingFlag"></ProgressView>
  <PartnerAdmin coded="customerTOP" />
  <v-row justify="center">
    <CustomerMenu />
  </v-row>
  <v-row>
    <v-col class="ma-0">
      <pankuzuMain
        :partnerid="paramId"
        :adminhref="{
          pageName: 'partnerEdit',
        }"
      ></pankuzuMain>
      <v-row no-gutters>
        <v-col cols="12" class="ml-2">
          <ComponentButton
            text="登録"
            color="primary"
            class="my-3"
            @onClick="addRegist()"
            :disabled="registButton || passwordInvalid"
          />
        </v-col>
      </v-row>
      <v-tabs class="ml-2" v-model="tab">
        <v-tab value="1">{{ textString.CompanyEdit }}</v-tab>
        <v-tab value="2">行動価値用要素名</v-tab>
      </v-tabs>
      <ComponentAlert
        v-if="errorAlertFlag"
        type="error"
        text="登録に失敗しました"
      ></ComponentAlert>
      <ComponentAlert
        v-if="successAlertFlag"
        type="success"
        text="登録に成功しました"
      ></ComponentAlert>
      <v-window v-model="tab" class="mt-2">
        <v-window-item value="1">
          <v-row no-gutters class="mt-0">
            <v-col cols="12" class="pa-2 ma-2">
              <addPartnerForm
                title="企業名"
                :hideDetails="`auto`"
                :displayTextValue="userDetail?.name"
              ></addPartnerForm>
              <addPartnerForm
                title="ID"
                :hideDetails="`auto`"
                :displayTextValue="userDetail?.login_id"
              ></addPartnerForm>
              <addPartnerForm
                title="パスワード"
                :hideDetails="`auto`"
                class="w-75"
                :passwordFlag="true"
                :maxlength="15"
                :value="form.password"
                :rules="[checkPasswordEdit]"
                @onBlur="(e) => (form.password = e)"
              ></addPartnerForm>
              <addPostCodeForm
                title="郵便番号"
                class="w-100"
                :hideDetails="true"
                :value="form.post"
                type="post"
                @onBlur="(e, type) => postBlur(e, type)"
              ></addPostCodeForm>
              <addPrefCodeForm
                title="都道府県"
                label="都道府県を選択"
                class="w-50"
                :hideDetails="true"
                :items="prefs"
                :value="form.preftext ?? ``"
                type="pref"
                @onChange="(e) => (form.preftext = String(e))"
              ></addPrefCodeForm>
              <addPartnerForm
                title="住所"
                text="住所を入力してください"
                class="w-100"
                :hideDetails="true"
                :value="form.addressText ?? ``"
                type="addressText"
                @onBlur="(e) => (form.addressText = e)"
              ></addPartnerForm>
              <addPartnerForm
                title="建物名"
                text="建物名を入力してください"
                class="w-100"
                :hideDetails="true"
                :value="form.addressText2 ?? ``"
                type="addressText2"
                @onBlur="(e) => (form.addressText2 = e)"
              ></addPartnerForm>
              <addPartnerForm
                title="電話番号"
                text="電話番号を入力してください"
                class="w-100"
                :hideDetails="false"
                messages="例)03-0000-0000"
                :value="form.tel ?? ``"
                type="tel"
                @onBlur="(e) => (form.tel = e)"
              ></addPartnerForm>
              <addPartnerForm
                title="FAX番号"
                text="FAX番号を入力してください"
                class="w-100"
                :hideDetails="false"
                messages="例)03-0000-0000"
                :value="form.fax ?? ``"
                @onBlur="(e) => (form.fax = e)"
              ></addPartnerForm>
            </v-col>
          </v-row>
          <v-row no-gutters class="mt-1">
            <v-col cols="12" class="pa-2 ma-2">
              <addPartnerForm
                title="主担当者氏名"
                text="主担当者氏名を入力してください"
                class="w-100"
                :hideDetails="`auto`"
                :value="form.person"
                :rules="[(e) => requiredValue(e, '主担当者氏名')]"
                @onBlur="(e) => (form.person = e)"
              ></addPartnerForm>
              <addPartnerForm
                title="主担当者アドレス"
                text="主担当者アドレスを入力してください"
                class="w-100"
                :hideDetails="`auto`"
                type="person_address"
                :value="form.person_address"
                :rules="[(e) => requiredValue(e, '主担当者アドレス')]"
                @onBlur="(e) => (form.person_address = e)"
              ></addPartnerForm>
              <addPartnerForm
                title="連絡先"
                text="連絡先を入力してください"
                class="w-50"
                :hideDetails="`auto`"
                type="person_tel"
                :value="form.person_tel"
                messages="例)03-0000-0000"
                @onBlur="(e) => (form.person_tel = e)"
              ></addPartnerForm>
              <addPartnerForm
                title="副担当者氏名"
                text="副担当者氏名を入力してください"
                class="w-100"
                :hideDetails="`auto`"
                type="person2"
                :value="form.person2"
                @onBlur="(e) => (form.person2 = e)"
              ></addPartnerForm>
              <addPartnerForm
                title="副担当者アドレス"
                text="副担当者アドレスを入力してください"
                class="w-100"
                :hideDetails="`auto`"
                type="person_address2"
                :value="form.person_address2"
                @onBlur="(e) => (form.person_address2 = e)"
              ></addPartnerForm>
            </v-col>
          </v-row>
        </v-window-item>
        <v-window-item value="2">
          <v-table class="bg-blue-lighten-4">
            <thead class="bg-blue-darken-1">
              <tr>
                <td class="pa-3">
                  行動価値用要素名
                  <br />
                  ※行動価値エクセルダウンロードで利用する要素名になります。
                </td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="bg-white">自己感情モニタリング力</td>
              </tr>
              <tr>
                <td class="bg-white">客観的自己評価力</td>
              </tr>
              <tr>
                <td class="bg-white">自己肯定力</td>
              </tr>
              <tr>
                <td class="bg-white">コントロール＆アチーブメント力</td>
              </tr>
              <tr>
                <td class="bg-white">ビジョン創出力</td>
              </tr>
              <tr>
                <td class="bg-white">ポジティブ思考力</td>
              </tr>
              <tr>
                <td class="bg-white">対人共感力</td>
              </tr>
              <tr>
                <td class="bg-white">状況察知力</td>
              </tr>
              <tr>
                <td class="bg-white">ホスピタリティ発揮力</td>
              </tr>
              <tr>
                <td class="bg-white">リーダーシップ発揮力</td>
              </tr>
              <tr>
                <td class="bg-white">アサーション発揮力</td>
              </tr>
              <tr>
                <td class="bg-white">集団適応力</td>
              </tr>
            </tbody>
          </v-table>
        </v-window-item>
      </v-window>
    </v-col>
  </v-row>
</template>
<style lang="scss"></style>
