<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">

      <el-form-item label="证件号码" prop="idNumber">
        <el-input
          v-model="queryParams.idNumber"
          placeholder="请输入证件号码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="姓名" prop="fullName">
        <el-input
          v-model="queryParams.fullName"
          placeholder="请输入姓名"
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
      <el-form-item label="上级经理" prop="manager">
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

      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['system:info:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="infoList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="客户ID" align="center" prop="userId" />
      <el-table-column label="业务员ID" align="center" prop="employeeId" />
      <el-table-column label="证件类型" align="center" prop="idType">
        <template slot-scope="scope">
          <span v-if="scope.row.idType === 'passport'">护照</span>
          <span v-else-if="scope.row.idType === 'id_card'">身份证</span>
          <span v-else-if="scope.row.idType === 'driver_license'">驾驶证</span>
          <span v-else-if="scope.row.idType === 'other'">其他</span>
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
      <el-table-column label="头像" align="center" prop="avatar">
        <template slot-scope="scope">
          <el-image
            :src="scope.row.avatar"
            fit="scale-down"            style="width: 80px; height: 80px"
            :preview-src-list="[scope.row.avatar]"
            v-if="scope.row.avatar"
          >
            <div slot="error" class="image-slot">
              <i class="el-icon-picture-outline"></i>
            </div>
          </el-image>
        </template>
      </el-table-column>
      <el-table-column label="证件正面照" align="center" prop="frontIdFileUrl">
        <template slot-scope="scope">
          <el-image
            :src="scope.row.frontIdFileUrl"
            fit="scale-down"            style="width: 80px; height: 80px"
            :preview-src-list="[scope.row.frontIdFileUrl]"
            v-if="scope.row.frontIdFileUrl"
          >
            <div slot="error" class="image-slot">
              <i class="el-icon-picture-outline"></i>
            </div>
          </el-image>
        </template>
      </el-table-column>
      <el-table-column label="证件反面照" align="center" prop="backIdFileUrl">
        <template slot-scope="scope">
          <el-image
            :src="scope.row.backIdFileUrl"
            fit="scale-down"            style="width: 80px; height: 80px"
            :preview-src-list="[scope.row.backIdFileUrl]"
            v-if="scope.row.backIdFileUrl"
          >
            <div slot="error" class="image-slot">
              <i class="el-icon-picture-outline"></i>
            </div>
          </el-image>
        </template>
      </el-table-column>
      <el-table-column label="姓名" align="center" prop="fullName" />
      <el-table-column label="年龄" align="center" prop="age" />
      <el-table-column label="手机号码" align="center" prop="phoneNumber" />
      <el-table-column label="电子邮箱" align="center" prop="email" />
      <el-table-column label="上级经理ID" align="center" prop="manager" />
      <el-table-column label="联系地址" align="center" prop="address" />
      <el-table-column label="手机区号" align="center" prop="countryCode" />
      <el-table-column label="家庭主要经济来源" align="center" prop="primaryIncomeSource" />
      <el-table-column label="性别" align="center" prop="gender">
        <template slot-scope="scope">
          <span v-if="scope.row.gender === '0'">未知</span>
          <span v-else-if="scope.row.gender === '1'">男</span>
          <span v-else-if="scope.row.gender === '2'">女</span>
          <span v-else>{{ scope.row.gender }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否有房贷" align="center" prop="hasMortgage">
        <template slot-scope="scope">
          <span v-if="scope.row.hasMortgage === '0'">未知</span>
          <span v-else-if="scope.row.hasMortgage === '1'">是</span>
          <span v-else-if="scope.row.hasMortgage === '2'">否</span>
          <span v-else>{{ scope.row.hasMortgage }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否需要赡养" align="center" prop="requiresSupport">
        <template slot-scope="scope">
          <span v-if="scope.row.requiresSupport === '0'">未知</span>
          <span v-else-if="scope.row.requiresSupport === '1'">是</span>
          <span v-else-if="scope.row.requiresSupport === '2'">否</span>
          <span v-else>{{ scope.row.requiresSupport }}</span>
        </template>
      </el-table-column>
      <el-table-column label="婚姻状况" align="center" prop="maritalStatus">
        <template slot-scope="scope">
          <span v-if="scope.row.maritalStatus === 'SINGLE'">未婚</span>
          <span v-else-if="scope.row.maritalStatus === 'MARRIED'">已婚</span>
          <span v-else-if="scope.row.maritalStatus === 'DIVORCED'">离异</span>
          <span v-else-if="scope.row.maritalStatus === 'WIDOWED'">丧偶</span>
          <span v-else-if="scope.row.maritalStatus === 'OTHER'">其他</span>
          <span v-else>{{ scope.row.maritalStatus }}</span>
        </template>
      </el-table-column>
      <el-table-column label="出生年月日" align="center" prop="birthDay" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.birthDay, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="子女数量" align="center" prop="childCount" />
      <el-table-column label="人脸验证状态" align="center" prop="faceVerifyStatus">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.faceVerifyStatus === 0" type="info">未验证</el-tag>
          <el-tag v-else-if="scope.row.faceVerifyStatus === 1" type="warning">验证中</el-tag>
          <el-tag v-else-if="scope.row.faceVerifyStatus === 2" type="success">验证成功</el-tag>
          <el-tag v-else-if="scope.row.faceVerifyStatus === 3" type="danger">验证失败</el-tag>
          <span v-else>{{ scope.row.faceVerifyStatus }}</span>
        </template>
      </el-table-column>
      <el-table-column label="人脸验证时间" align="center" prop="faceVerifyTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.faceVerifyTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="人脸比对分数" align="center" prop="faceVerifyScore" />
      <el-table-column label="人脸照片" align="center" prop="faceImageUrl">
        <template slot-scope="scope">
          <el-image
            :src="scope.row.faceImageUrl"
            fit="scale-down"            style="width: 80px; height: 80px"
            :preview-src-list="[scope.row.faceImageUrl]"
            v-if="scope.row.faceImageUrl"
          >
            <div slot="error" class="image-slot">
              <i class="el-icon-picture-outline"></i>
            </div>
          </el-image>
        </template>
      </el-table-column>
      <el-table-column label="审核状态" align="center" prop="status">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status === '0'" type="warning">待审核</el-tag>
          <el-tag v-else-if="scope.row.status === '1'" type="success">审核通过</el-tag>
          <el-tag v-else-if="scope.row.status === '2'" type="danger">审核拒绝</el-tag>
          <span v-else>{{ scope.row.status }}</span>
        </template>
      </el-table-column>
      <el-table-column label="审核时间" align="center" prop="reviewTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.reviewTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="审核操作员" align="center" prop="reviewOperator" />
      <el-table-column label="审核意见" align="center" prop="reviewComment" />
      <el-table-column label="房贷月供" align="center" prop="monthlyMortgagePayment" />
      <el-table-column label="子女教育支出" align="center" prop="childrenEducationExpense" />
      <el-table-column label="家庭人数" align="center" prop="familyCount" />
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['system:client:edit']"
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

    <!-- 审核对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="审核状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio :label="1">审核通过</el-radio>
            <el-radio :label="2">审核拒绝</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="审核意见" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitAuth">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {listInfo, getInfo, delInfo, addInfo, updateInfo, authInfo} from "@/api/system/client"
import {parseTime} from "@/utils/ruoyi";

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
      // 客户信息表格数据
      infoList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        userId: null,
        userTempId: null,
        employeeId: null,
        userType: null,
        idType: null,
        idNumber: null,
        issueDate: null,
        expiryDate: null,
        avatar: null,
        frontIdFileUrl: null,
        backIdFileUrl: null,
        fullName: null,
        age: null,
        phoneNumber: null,
        email: null,
        manager: null,
        address: null,
        avatarUrl: null,
        countryCode: null,
        primaryIncomeSource: null,
        gender: null,
        hasMortgage: null,
        requiresSupport: null,
        maritalStatus: null,
        birthDay: null,
        childCount: null,
        certifyId: null,
        faceVerifyStatus: null,
        faceVerifyTime: null,
        faceVerifyScore: null,
        faceImageUrl: null,
        status: null,
        reviewTime: null,
        reviewOperator: null,
        reviewComment: null,
        monthlyMortgagePayment: null,
        childrenEducationExpense: null,
        familyCount: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {

      }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    parseTime,
    /** 查询客户信息列表 */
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
        userTempId: null,
        employeeId: null,
        userType: null,
        idType: null,
        idNumber: null,
        issueDate: null,
        expiryDate: null,
        avatar: null,
        frontIdFileUrl: null,
        backIdFileUrl: null,
        fullName: null,
        age: null,
        phoneNumber: null,
        email: null,
        manager: null,
        address: null,
        avatarUrl: null,
        countryCode: null,
        primaryIncomeSource: null,
        gender: null,
        hasMortgage: null,
        requiresSupport: null,
        maritalStatus: null,
        birthDay: null,
        childCount: null,
        certifyId: null,
        faceVerifyStatus: null,
        faceVerifyTime: null,
        faceVerifyScore: null,
        faceImageUrl: null,
        status: null,
        reviewTime: null,
        reviewOperator: null,
        reviewComment: null,
        monthlyMortgagePayment: null,
        childrenEducationExpense: null,
        familyCount: null,
        remark: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null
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
    /** 新增按钮操作 */
    handleAdd() {
      this.reset()
      this.open = true
      this.title = "添加客户信息"
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset()
      const id = row.id || this.ids
      getInfo(id).then(response => {
        this.form = response.data
        this.open = true
        this.title = "审核客户信息"
      })
    },
    submitAuth(){
      if (this.form.id != null) {
        authInfo(this.form).then(response => {
          this.$modal.msgSuccess("审核成功")
          this.open = false
          this.getList()
        })
      }
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateInfo(this.form).then(response => {
              this.$modal.msgSuccess("修改成功")
              this.open = false
              this.getList()
            })
          } else {
            addInfo(this.form).then(response => {
              this.$modal.msgSuccess("新增成功")
              this.open = false
              this.getList()
            })
          }
        }
      })
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids
      this.$modal.confirm('是否确认删除客户信息编号为"' + ids + '"的数据项？').then(function() {
        return delInfo(ids)
      }).then(() => {
        this.getList()
        this.$modal.msgSuccess("删除成功")
      }).catch(() => {})
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('system/info/export', {
        ...this.queryParams
      }, `info_${new Date().getTime()}.xlsx`)
    }
  }
}
</script>
