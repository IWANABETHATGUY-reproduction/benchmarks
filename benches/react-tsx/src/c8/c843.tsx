import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2530 } from '../c25/c2530';
import { Component2531 } from '../c25/c2531';
import { Component2532 } from '../c25/c2532';

interface Item843<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode843 { Compact, Expanded, Hidden }

export interface Component843Props extends BaseProps {
  label?: string;
  initialMode?: Mode843;
  children?: ReactNode;
}

function computeItems843(seed: number, size: number): Item843[] {
  const items: Item843[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 853) % 997 });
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

export function Component843({ id, depth, className, onSelect, label = 'Component 843', initialMode = Mode843.Compact }: Component843Props) {
  const [mode, setMode] = useState<Mode843>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems843(853, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode843.Compact ? Mode843.Expanded : Mode843.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode843.Hidden) return null;

  return (
    <section className={classNames('component-843', className, mode === Mode843.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode843.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2530 id={id + '-2530'} depth={depth + 1} onSelect={onSelect} />
        <Component2531 id={id + '-2531'} depth={depth + 1} onSelect={onSelect} />
        <Component2532 id={id + '-2532'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
