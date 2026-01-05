"use client";

import React, { FC, useCallback, useEffect, useMemo, useState } from "react"
import { useGetCategoriesPartner, useGetCategoriesStore } from "@/hook/useCategories"
import { TCategoryPartner } from "@/type/EIInformation"
import { compact, find, first, get, isArray, isEmpty, map } from "lodash"
import "swiper/swiper-bundle.css"
import { css } from "@emotion/css"
import classNames from "classnames"
import { Select } from "@/component/DesignSystem/Basic/Select"
import { Popover } from "antd"
import { Button } from "@/component/DesignSystem/Basic/Button/index"
import { CategoryItem } from "@/app/(home)/section/CardPrductSection/CategoryItem";

type Props = {
    setCatId: (data: string | number | undefined) => void,
    setIsSelected: (data: boolean) => void
}

const SelectCategory : FC<Props> = ({ setCatId , setIsSelected}) => {
    const { data: dataPartnerLevel1 } = useGetCategoriesStore()
    const [categorySelected, setCategorySelected] = useState<TCategoryPartner | undefined>(undefined)
    const [partnerLevel1, setPartnerLevel1] = useState<any[]>([])
  
    // const { data: dataCategoryStore } = useGetCategoriesStore()
    // useEffect(() => {
    //   if (dataCategoryStore && dataPartnerLevel1) {
    //     const targetObject = dataPartnerLevel1?.find((obj:any) => obj.categoryId === Number(dataCategoryStore?.categoryIds?.[0]))
    //     setCategorySelected(targetObject)
    //     setCatId(dataCategoryStore?.categoryIds?.[0])
    //   }
    //   // eslint-disable-next-line
    // }, [dataCategoryStore])
  
    const [openSelectBox, setOpenSelectBox] = useState<boolean>(false)
    const [childrenId, setChildrenId] = useState<number>()
    const [active, setActive] = useState<{ categoryId: number | null; level: number }[]>([
      { categoryId: null, level: 1 },
      { categoryId: null, level: 2 },
      { categoryId: null, level: 3 },
    ])
  
    const isActived = useCallback((id: number) => !!find(active, { categoryId: id }), [active])
    const [params, setParams] = useState<{marketPlace: string, parentId?: string | number}>({marketPlace: "1688"})
    const [enabledApi, setEnabledApi] = useState<boolean>(false)
    const { data: dataPartnerChildren } = useGetCategoriesPartner(params, enabledApi)
    const [partnerChildren, setPartnerChildren] = useState<any[]>([])

    useEffect(() => {
        if (dataPartnerLevel1) {
          setCatId(get(dataPartnerLevel1, "0.categoryId"))
          setPartnerLevel1(dataPartnerLevel1)
          setCategorySelected(get(dataPartnerLevel1, "0"))
        } else {
            setEnabledApi(true)
            setParams({marketPlace: "1688"})
            setPartnerLevel1([])
        }
        // eslint-disable-next-line
      },[dataPartnerLevel1])
  
    const partnerchildrenById = useMemo(
        () => compact(find(dataPartnerChildren, { categoryId: childrenId })?.children || []),
        [childrenId, dataPartnerChildren]
    )

    useEffect(() => {
        if (!dataPartnerLevel1 && !partnerLevel1.length && dataPartnerChildren) {
            setPartnerLevel1(dataPartnerChildren)
            setCatId(get(dataPartnerChildren, "0.categoryId"))
            if (!categorySelected) setCategorySelected(get(dataPartnerChildren, "0"))
        }
        if (dataPartnerChildren && partnerLevel1.length) {
            setPartnerChildren(dataPartnerChildren)
        }
        // eslint-disable-next-line
    }, [dataPartnerChildren])
    
    const onSetCategory = useCallback((id: number, level: number) => {
      setActive((prev) => {
        const newCategory = [...prev]
        switch (level) {
          case 1:
            newCategory[1] = { categoryId: null, level: 2 }
            newCategory[2] = { categoryId: null, level: 3 }
            break
          case 2:
            newCategory[2] = { categoryId: null, level: 3 }
            break
          default:
            break
        }
        newCategory[level - 1] = { categoryId: id, level }
        return newCategory
      })
    }, [])

    const scrollbar = css({
        '.scrollbar-visible::-webkit-scrollbar': {
            width: 6,
            'background-color': '#f1f1f1',
            'border-radius': 10,
        },
        '.scrollbar-visible::-webkit-scrollbar-thumb': {
            width: 6,
            'background-color': '#969696',
            'border-radius': 20,
        },
    })

  return (
    <>
        <div className="md:flex hidden mt-3 mb-5 mr-4">
            <Popover
                arrow={false}
                trigger={['click']}
                placement="bottomLeft"
                open={openSelectBox}
                overlayClassName={classNames(
                    css({
                    '.ant-popover-content': {
                        marginTop: 8,
                    },
                    '.ant-popover-inner': {
                        padding: 8,
                    },
                    })
                )}
                onOpenChange={(open:any) => setOpenSelectBox(open)}
                content={
                    <div className={classNames('top-full transition-all  duration-150 ease-out', scrollbar)}>
                        <div className="flex overflow-hidden gap-1 mb-4">
                            <div className="lg:w-[250px] md:w-[200px]">
                                <ul
                                    className={`m-0 p-0 h-[150px] overflow-y-auto scrollbar-visible ${
                                    isArray(partnerLevel1) && partnerLevel1.length > 5 && 'pr-2'
                                    }`}
                                >
                                    {map(partnerLevel1, (category, index) => {
                                    return (
                                        <CategoryItem
                                        key={index}
                                        category={category}
                                        onClick={() => {
                                            onSetCategory(Number(category.categoryId), 1)
                                            setCategorySelected(category)
                                            setEnabledApi(true)
                                            setParams({
                                                marketPlace: "1688",
                                                parentId: category?.categoryId
                                            })
                                        }}
                                        isActive={isActived(Number(category?.categoryId))}
                                        />
                                    )
                                    })}
                                </ul>
                            </div>
                            {!isEmpty(partnerChildren) && params?.parentId && (
                                <div className={` lg:w-[250px] md:w-[200px]`}>
                                    <ul
                                        className={`m-0 p-0 h-[150px] overflow-y-auto scrollbar-visible ${
                                            isArray(partnerChildren) && partnerChildren.length > 5 && 'pr-2'
                                        }`}
                                        >
                                        {map(partnerChildren, (category, index) => {
                                            return (
                                            <CategoryItem
                                                key={index}
                                                category={category}
                                                onClick={() => {
                                                onSetCategory(Number(category.categoryId), 2)
                                                setChildrenId(Number((category?.categoryId)))
                                                setCategorySelected(category)
                                                }}
                                                isActive={isActived(Number(category.categoryId))}
                                                isShowIcon={!isEmpty(compact(category.children))}
                                            />
                                            )
                                        })}
                                    </ul>
                                </div>
                            )}
                            {!isEmpty(partnerchildrenById) && (
                                <div className="lg:w-[250px] md:w-[200px]">
                                    <ul
                                        className={`m-0 p-0 h-[150px] overflow-y-auto scrollbar-visible ${
                                            isArray(partnerchildrenById) && partnerchildrenById.length > 5 && 'pr-2'
                                        }`}
                                        >
                                        {map(partnerchildrenById, (category, index) => {
                                            return (
                                            <CategoryItem
                                                key={index}
                                                category={category}
                                                onClick={() => {
                                                setCategorySelected(category)
                                                onSetCategory(Number(category.categoryId), 3)
                                                }}
                                                isShowIcon={!isEmpty(compact(category.children))}
                                                isActive={isActived(Number(category.categoryId))}
                                            />
                                            )
                                        })}
                                    </ul>
                                </div>
                            )}
                        </div>
                        <div className="flex justify-end border-t border-neutral_300 pt-4">
                            <Button
                                title="Xác nhận"
                                onClick={() => {
                                    setCatId(categorySelected?.categoryId)
                                    setOpenSelectBox(false)
                                    setIsSelected(true)
                                }}
                            />
                        </div>
                    </div>
                }
                >
                <Select
                    className="w-[260px] hover:border-primary"
                    open={false}
                    value={
                    !categorySelected
                        ? { label: first(dataPartnerLevel1)?.name, value: first(dataPartnerLevel1)?.categoryId }
                        : { label: categorySelected?.name, value: categorySelected?.categoryId }
                    }
                    placeholder="Đang tải dữ liệu"
                />
            </Popover>

        </div>
    </>
  )
}

export default SelectCategory