import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ErrorAlert from '~/components/ErrorAlert.vue'

describe('ErrorAlert', () => {
  it('renders the error message', () => {
    const wrapper = mount(ErrorAlert, {
      props: {
        message: 'Something went wrong',
      },
    })

    expect(wrapper.text()).toContain('Something went wrong')
  })

  it('renders inside a paragraph tag', () => {
    const wrapper = mount(ErrorAlert, {
      props: {
        message: 'Error occurred',
      },
    })

    expect(wrapper.find('p').exists()).toBe(true)
  })
})
