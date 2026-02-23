import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppNavigation from '~/components/AppNavigation.vue'

const mountNavigation = () =>
  mount(AppNavigation, {
    global: {
      stubs: {
        NuxtLink: {
          props: ['to'],
          template: '<a :href="to"><slot /></a>',
        },
      },
    },
  })

describe('AppNavigation', () => {
  it('renders a nav element', () => {
    const wrapper = mountNavigation()
    expect(wrapper.find('nav').exists()).toBe(true)
  })

  it('contains a Home link', () => {
    const wrapper = mountNavigation()
    const links = wrapper.findAll('a')
    const homeLink = links.find(l => l.text() === 'Home')
    expect(homeLink).toBeDefined()
    expect(homeLink!.attributes('href')).toBe('/')
  })

  it('contains a Blogs link', () => {
    const wrapper = mountNavigation()
    const links = wrapper.findAll('a')
    const blogsLink = links.find(l => l.text() === 'Blogs')
    expect(blogsLink).toBeDefined()
    expect(blogsLink!.attributes('href')).toBe('/blogs')
  })

  it('contains a Create Blog link', () => {
    const wrapper = mountNavigation()
    const links = wrapper.findAll('a')
    const createLink = links.find(l => l.text() === 'Create Blog')
    expect(createLink).toBeDefined()
    expect(createLink!.attributes('href')).toBe('/blogs/create')
  })

  it('renders exactly 3 navigation links', () => {
    const wrapper = mountNavigation()
    const links = wrapper.findAll('a')
    expect(links).toHaveLength(3)
  })
})
