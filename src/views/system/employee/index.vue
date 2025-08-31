<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch"
             label-width="150px">
      <el-form-item label="证件号码" prop="idNumber">
        <el-input
          v-model="queryParams.idNumber"
          placeholder="请输入证件号码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="证件颁发日期" prop="issueDate">
        <el-date-picker clearable
                        v-model="queryParams.issueDate"
                        type="date"
                        value-format="yyyy-MM-dd"
                        placeholder="请选择证件颁发日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="证件有效期截止日期" prop="expiryDate">
        <el-date-picker clearable
                        v-model="queryParams.expiryDate"
                        type="date"
                        value-format="yyyy-MM-dd"
                        placeholder="请选择证件有效期截止日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="全名" prop="fullName">
        <el-input
          v-model="queryParams.fullName"
          placeholder="请输入全名"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="年龄" prop="age">
        <el-input
          v-model="queryParams.age"
          placeholder="请输入年龄"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="手机号码" prop="phoneNumber">
        <el-input
          v-model="queryParams.phoneNumber"
          placeholder="请输入手机号码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="电子邮箱" prop="email">
        <el-input
          v-model="queryParams.email"
          placeholder="请输入电子邮箱"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="上级经理ID" prop="manager">
        <el-input
          v-model="queryParams.manager"
          placeholder="请输入上级经理ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
<!--      <el-col :span="1.5">-->
<!--        <el-button-->
<!--          type="warning"-->
<!--          plain-->
<!--          icon="el-icon-download"-->
<!--          size="mini"-->
<!--          @click="handleExport"-->
<!--        >导出</el-button>-->
<!--      </el-col>-->
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="infoList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="用户ID" align="center" prop="userId" />
<!--      <el-table-column label="用户类型" align="center" prop="userType" />-->
      <el-table-column label="证件类型" align="center" prop="idType">
        <template slot-scope="scope">
          <span v-if="scope.row.idType === 'passport'">护照</span>
          <span v-else-if="scope.row.idType === 'id_card'">身份证</span>
          <span v-else-if="scope.row.idType === 'driver_license'">驾照</span>
          <span v-else>{{ scope.row.idType }}</span>
        </template>
      </el-table-column>
      <el-table-column label="证件号码" align="center" prop="idNumber" />
      <el-table-column label="证件颁发日期" align="center" prop="issueDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.issueDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="证件有效期截止日期" align="center" prop="expiryDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.expiryDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="证件正面照URL" align="center" prop="frontIdFileUrl">
        <template slot-scope="scope">
          <el-image
            :src="scope.row.frontIdFileUrl"
            style="width: 100px; height: 100px"
            fit="cover"
            preview-teleported
            :preview-src-list="[scope.row.frontIdFileUrl]"
            v-if="scope.row.frontIdFileUrl">
          </el-image>
          <span v-else>无图片</span>
        </template>
      </el-table-column>

      <el-table-column label="证件反面照URL" align="center" prop="backIdFileUrl">
        <template slot-scope="scope">
          <el-image
            :src="scope.row.backIdFileUrl"
            style="width: 100px; height: 100px"
            fit="cover"
            preview-teleported
            :preview-src-list="[scope.row.backIdFileUrl]"
            v-if="scope.row.backIdFileUrl">
          </el-image>
          <span v-else>无图片</span>
        </template>
      </el-table-column>

<!--      <el-table-column label="身份是否确认" align="center" prop="identityConfirmed" />-->
      <el-table-column label="专业经验描述" align="center" prop="professionalExperience" />
<!--      <el-table-column label="账户名称" align="center" prop="accountName" />-->
      <el-table-column label="全名" align="center" prop="fullName" />
      <el-table-column label="年龄" align="center" prop="age" />
      <el-table-column label="手机号码" align="center" prop="phoneNumber" />
      <el-table-column label="电子邮箱" align="center" prop="email" />
      <el-table-column label="上级经理ID" align="center" prop="manager" />
      <el-table-column label="联系地址" align="center" prop="address" />
<!--      <el-table-column label="个人头像URL" align="center" prop="avatarUrl" />-->
      <el-table-column label="手机区号" align="center" prop="countryCode" />
      <el-table-column label="性别" align="center" prop="gender" />
      <el-table-column label="出生年月日" align="center" prop="birthday" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.birthday, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="部门状态" align="center" prop="status" />
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-arrow-down"
            @click="handleAuth(scope.row)"
          >审核</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 审核代理人信息 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="150px">
        <el-input v-show="false" v-model="form.id" />
        <el-form-item label="用户ID" prop="userId">
          <el-input :disabled=false v-model="form.userId" placeholder="请输入用户ID" />
        </el-form-item>
        <el-form-item label="证件号码" prop="idNumber">
          <el-input :disabled=false  v-model="form.idNumber" placeholder="请输入证件号码" />
        </el-form-item>
        <el-form-item label="证件颁发日期" prop="issueDate">
          <el-date-picker :disabled=false  clearable
                          v-model="form.issueDate"
                          type="date"
                          value-format="yyyy-MM-dd"
                          placeholder="请选择证件颁发日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="证件有效期截止日期" prop="expiryDate">
          <el-date-picker clearable
                          v-model="form.expiryDate"
                          type="date"
                          value-format="yyyy-MM-dd"
                          placeholder="请选择证件有效期截止日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="证件正面照URL" prop="frontIdFileUrl">
          <el-image :src="form.frontIdFileUrl" style="width: 100px; height: 100px" fit="cover" />
        </el-form-item>
        <el-form-item label="证件反面照URL" prop="backIdFileUrl">
          <el-image :src="form.backIdFileUrl" style="width: 100px; height: 100px" fit="cover" />
        </el-form-item>
        <el-form-item label="专业经验描述" prop="professionalExperience">
          <el-input v-model="form.professionalExperience" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="全名" prop="fullName">
          <el-input v-model="form.fullName" placeholder="请输入全名" />
        </el-form-item>
        <el-form-item label="年龄" prop="age">
          <el-input v-model="form.age" placeholder="请输入年龄" />
        </el-form-item>
        <el-form-item label="手机号码" prop="phoneNumber">
          <el-input v-model="form.phoneNumber" placeholder="请输入手机号码" />
        </el-form-item>
        <el-form-item label="电子邮箱" prop="email">
          <el-input v-model="form.email" placeholder="请输入电子邮箱" />
        </el-form-item>
        <el-form-item label="联系地址" prop="address">
          <el-input v-model="form.address" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="手机区号" prop="countryCode">
          <el-input v-model="form.countryCode" placeholder="请输入手机区号" />
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-input v-model="form.gender" placeholder="请输入性别" />
        </el-form-item>
        <el-form-item label="出生年月日" prop="birthday">
          <el-date-picker clearable
                          v-model="form.birthday"
                          type="date"
                          value-format="yyyy-MM-dd"
                          placeholder="请选择出生年月日">
          </el-date-picker>
        </el-form-item>
        <!-- 审核历史信息 -->
        <el-form-item label="审核历史" v-if="form.auditInfoRespList && form.auditInfoRespList.length > 0">
          <div class="audit-history">
            <div v-for="(audit, index) in form.auditInfoRespList" :key="index" class="audit-item">
              <span>
                {{index+1}}:
              </span>
              <el-tag :type="audit.auditStatus === 2 ? 'success' : 'danger'" size="mini">
                {{ audit.auditStatus === 2 ? '通过' : '拒绝' }}
              </el-tag>
              <div class="audit-info">
                审核人 :{{ audit.auditorName}}
              </div>
              <div class="audit-info">
                审核时间 :{{ audit.auditTime }}
              </div>
              <div class="audit-remark" v-if="audit.remark">
                备注: {{ audit.remark }}
              </div>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="warning" @click="submitRefuse">审核拒绝</el-button>
        <el-button type="primary" @click="submitPass">审核通过</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listInfo, getInfo, delInfo, authInfo} from "@/api/system/employee"

export default {
  name: "Info",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 员工信息表格数据
      infoList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      authInfo:{
        id: null,
        userId: null,
        remark: null,
        auditStatus: null
      },
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        userId: null,
        userType: null,
        idType: null,
        idNumber: null,
        issueDate: null,
        expiryDate: null,
        frontIdFileUrl: null,
        backIdFileUrl: null,
        identityConfirmed: null,
        professionalExperience: null,
        accountName: null,
        fullName: null,
        age: null,
        phoneNumber: null,
        email: null,
        manager: null,
        address: null,
        avatarUrl: null,
        countryCode: null,
        gender: null,
        birthday: null,
        status: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        userId: [
          { required: true, message: "用户ID不能为空", trigger: "blur" }
        ],
        idType: [
          { required: true, message: "证件类型不能为空", trigger: "change" }
        ],
        idNumber: [
          { required: true, message: "证件号码不能为空", trigger: "blur" }
        ],
        fullName: [
          { required: true, message: "全名不能为空", trigger: "blur" }
        ],
      }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    /** 查询员工信息列表 */
    getList() {
      this.loading = true
      listInfo(this.queryParams).then(response => {
        this.infoList = response.rows
        this.total = response.total
        this.loading = false
      })
    },
    // 取消按钮
    cancel() {
      this.open = false
      this.reset()
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        userId: null,
        userType: null,
        idType: null,
        idNumber: null,
        issueDate: null,
        expiryDate: null,
        frontIdFileUrl: null,
        backIdFileUrl: null,
        identityConfirmed: null,
        professionalExperience: null,
        accountName: null,
        fullName: null,
        age: null,
        phoneNumber: null,
        email: null,
        manager: null,
        address: null,
        avatarUrl: null,
        countryCode: null,
        gender: null,
        birthday: null,
        status: null,
        remark: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        auditInfoRespList: null
      }
      this.resetForm("form")
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm")
      this.handleQuery()
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 打开审核页面 */
    handleAuth(row) {
      this.reset()
      const userId = row.userId
      getInfo(userId).then(response => {
        this.form = response.data
        this.open = true
        this.title = "审核代理人信息"
      })
    },
    /** 审核通过 */
    submitPass() {
      this.authInfo.id = this.form.id;
      this.authInfo.userId = this.form.userId;
      this.authInfo.userType = this.form.userType;
      this.authInfo.remark = this.form.remark;
      this.authInfo.auditStatus = 2;
      authInfo(this.authInfo).then(response => {
        this.$modal.msgSuccess("审核通过提交成功！")
        this.open = false
        this.getList()
      })
    },

    /** 审核拒绝 */
    submitRefuse() {
      this.authInfo.id = this.form.id;
      this.authInfo.userId = this.form.userId;
      this.authInfo.remark = this.form.remark;
      this.authInfo.userType = this.form.userType;
      this.authInfo.auditStatus = "-1";
      authInfo(this.authInfo).then(response => {
        this.$modal.msgSuccess("审核拒绝提交成功！")
        this.open = false
        this.getList()
      })
    }
  }
}
</script>
