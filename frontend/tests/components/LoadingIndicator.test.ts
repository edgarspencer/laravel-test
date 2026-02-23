import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LoadingIndicator from '~/components/LoadingIndicator.vue'

describe('LoadingIndicator', () => {
  it('renders default loading message', () => {
    const wrapper = mount(LoadingIndicator)

    expect(wrapper.text()).toBe('Loading...')
  })

  it('renders a custom message', () => {
    const wrapper = mount(LoadingIndicator, {
      props: {
        message: 'Fetching data...',
      },
    })

    expect(wrapper.text()).toBe('Fetching data...')
  })
})
