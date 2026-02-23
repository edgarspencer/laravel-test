import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BlogForm from '~/components/BlogForm.vue'

describe('BlogForm', () => {
  it('renders title and content fields', () => {
    const wrapper = mount(BlogForm, {
      props: { submitLabel: 'Save' },
    })

    expect(wrapper.find('input#title').exists()).toBe(true)
    expect(wrapper.find('textarea#content').exists()).toBe(true)
  })

  it('renders the submit button with custom label', () => {
    const wrapper = mount(BlogForm, {
      props: { submitLabel: 'Create Blog' },
    })

    expect(wrapper.find('button').text()).toBe('Create Blog')
  })

  it('shows "Saving..." when loading', () => {
    const wrapper = mount(BlogForm, {
      props: { submitLabel: 'Save', loading: true },
    })

    const button = wrapper.find('button')
    expect(button.text()).toBe('Saving...')
    expect(button.attributes('disabled')).toBeDefined()
  })

  it('populates fields with initial data', () => {
    const wrapper = mount(BlogForm, {
      props: {
        submitLabel: 'Update',
        initialData: {
          title: 'Existing Title',
          content: 'Existing content',
        },
      },
    })

    const titleInput = wrapper.find('input#title').element as HTMLInputElement
    const contentTextarea = wrapper.find('textarea#content').element as HTMLTextAreaElement

    expect(titleInput.value).toBe('Existing Title')
    expect(contentTextarea.value).toBe('Existing content')
  })

  it('starts with empty fields when no initial data', () => {
    const wrapper = mount(BlogForm, {
      props: { submitLabel: 'Create' },
    })

    const titleInput = wrapper.find('input#title').element as HTMLInputElement
    const contentTextarea = wrapper.find('textarea#content').element as HTMLTextAreaElement

    expect(titleInput.value).toBe('')
    expect(contentTextarea.value).toBe('')
  })

  it('emits submit event with form data', async () => {
    const wrapper = mount(BlogForm, {
      props: { submitLabel: 'Save' },
    })

    await wrapper.find('input#title').setValue('New Title')
    await wrapper.find('textarea#content').setValue('New content')
    await wrapper.find('form').trigger('submit')

    const emitted = wrapper.emitted('submit')
    expect(emitted).toBeTruthy()
    expect(emitted![0][0]).toEqual({
      title: 'New Title',
      content: 'New content',
    })
  })

  it('has required attribute on title input', () => {
    const wrapper = mount(BlogForm, {
      props: { submitLabel: 'Save' },
    })

    expect(wrapper.find('input#title').attributes('required')).toBeDefined()
  })

  it('has required attribute on content textarea', () => {
    const wrapper = mount(BlogForm, {
      props: { submitLabel: 'Save' },
    })

    expect(wrapper.find('textarea#content').attributes('required')).toBeDefined()
  })

  it('has maxlength attribute on title input', () => {
    const wrapper = mount(BlogForm, {
      props: { submitLabel: 'Save' },
    })

    expect(wrapper.find('input#title').attributes('maxlength')).toBe('255')
  })

  it('renders labels for accessibility', () => {
    const wrapper = mount(BlogForm, {
      props: { submitLabel: 'Save' },
    })

    expect(wrapper.find('label[for="title"]').exists()).toBe(true)
    expect(wrapper.find('label[for="content"]').exists()).toBe(true)
  })
})
