<template>
    <div class="c-bottom">
        <div class="content">
            <div class="left">湘ICP备2021011553号-1 联系电话：18175760278</div>
            <div class="right">
                <span>联系我们</span>
                <span>合作伙伴</span>
                <span>用户协议</span>
                <span>隐私协议</span>
            </div>
        </div>
    </div>
</template>

<script setup lan="ts">

</script>

<style scoped lang="less">
.c-bottom {
    width: 100%;
    height: 50px;
    background-color: #f0f2f5;
    display: flex;
    justify-content: center;

    .content {
        width: 1200px;
        height: 100%;
        // 左右铺开并居中
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 14px;

        .right {
            span {
                margin: 0px 5px;
            }
        }
    }
}
</style>