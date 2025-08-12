<script>
import appConfig from '@src/app.config'
import { authMethods, authComputed } from '@state/helpers'
import store from '@state/store'
export default {
  data() {
    return {
      form: {
        email: 'admin',
        password: 'password',
      },
    }
  },
  computed: {
    ...authComputed,
    appTitle: () => appConfig.title,
    hasEmailError: () => {
      return store.getters['auth/getEmailError']
    },
    hasPasswordError: () => {
      return store.getters['auth/getPasswordError']
    },
  },
  methods: {
    ...authMethods,
    handleSubmit(e) {
      e.preventDefault()
      this.passwordLogin({
        username: this.form.email,
        password: this.form.password,
      }).then(() => {
        if (this.loggedIn) {
          console.log('navigate')
          this.$router.push('/')
        }
      })
    },
  },
}
</script>

<template>
  <div class="login-page">
    <div class="login-wrapper">
      <div class="login-form-panel loginPanePosition">
        <h1 class="loginLogo">
          <a href="/" target="_blank" rel="noopener"
            class="card-link"
            style="opacity: 1; transform: translateY(0px) translateZ(0px);"
          >
            {{ appTitle }}
          </a>
        </h1>

        <div class="login-form-wrapper">
          <form class="login-form" @submit="handleSubmit">
            <div class="w-100 text-center">
              <div class="text-center">
                <small
                  style="font-size:18px; line-height:22px; color: #b9bbbe; font-weight: 400;"
                  class="text-black-50"
                >
                  Login to start
                </small>
              </div>

              <div class="mt-5 text-left">
                <div class="email-feld">
                  <div style="flex-direction: column;">
                    <h5 :class="[hasEmailError ? 'text-danger' : '']">Email</h5>
                    <input v-model="form['email']"
                      type="text"
                      style="height: 40px;" name="username"
                      :class="['form-control', hasEmailError ? 'is-invalid' : '']"
                      autocomplete="off" spellcheck="false" required autofocus
                    />
                    <span v-if="hasEmailError" class="invalid-feedback font-italic" role="alert">{{ hasEmailError }}</span>
                  </div>
                </div>

                <div class="password-field-group mt-3">
                  <h5 :class="[hasPasswordError ? 'text-danger' : '']">Password</h5>
                  <div class="input-wrapper">
                    <input v-model="form['password']" type="password"
                      :class="['form-control', hasPasswordError ? 'is-invalid' : '']"
                      autocomplete="off" spellcheck="false"
                      placeholder="" name="" maxlength="999" value=""
                    >
                    <span v-if="hasPasswordError" class="invalid-feedback font-italic" role="alert">{{ hasPasswordError }}</span>
                  </div>
                </div>

                <div class="mt-1">
                  <div class="mt-1">
                    <a href="" style="font-size: 13px;" class="lead card-link pl-0 pr-0">Forgot Your Password?</a>
                  </div>
                  <div class="mt-2">
                    <button class="btn btn-block btn-primary" style="opacity: 0.6">Login</button>
                  </div>
                  <div class="small mt-1">
                    <span>Need an account? <span><a href="" class="card-link">Request Here</a></span></span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped lang="scss">
@import '@src/design/pages/login.scss'
</style>
