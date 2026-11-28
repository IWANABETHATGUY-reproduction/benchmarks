import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1855 } from '../c18/c1855';
import { Component1856 } from '../c18/c1856';
import { Component1857 } from '../c18/c1857';

interface Item618<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode618 { Compact, Expanded, Hidden }

export interface Component618Props extends BaseProps {
  label?: string;
  initialMode?: Mode618;
  children?: ReactNode;
}

function computeItems618(seed: number, size: number): Item618[] {
  const items: Item618[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 757) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component618({ id, depth, className, onSelect, label = 'Component 618', initialMode = Mode618.Compact }: Component618Props) {
  const [mode, setMode] = useState<Mode618>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems618(757, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode618.Compact ? Mode618.Expanded : Mode618.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode618.Hidden) return null;

  return (
    <section className={classNames('component-618', className, mode === Mode618.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode618.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1855 id={id + '-1855'} depth={depth + 1} onSelect={onSelect} />
        <Component1856 id={id + '-1856'} depth={depth + 1} onSelect={onSelect} />
        <Component1857 id={id + '-1857'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
