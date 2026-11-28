import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2176 } from '../c21/c2176';
import { Component2177 } from '../c21/c2177';
import { Component2178 } from '../c21/c2178';

interface Item725<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode725 { Compact, Expanded, Hidden }

export interface Component725Props extends BaseProps {
  label?: string;
  initialMode?: Mode725;
  children?: ReactNode;
}

function computeItems725(seed: number, size: number): Item725[] {
  const items: Item725[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 332) % 997 });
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

export function Component725({ id, depth, className, onSelect, label = 'Component 725', initialMode = Mode725.Compact }: Component725Props) {
  const [mode, setMode] = useState<Mode725>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems725(332, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode725.Compact ? Mode725.Expanded : Mode725.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode725.Hidden) return null;

  return (
    <section className={classNames('component-725', className, mode === Mode725.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode725.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2176 id={id + '-2176'} depth={depth + 1} onSelect={onSelect} />
        <Component2177 id={id + '-2177'} depth={depth + 1} onSelect={onSelect} />
        <Component2178 id={id + '-2178'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
