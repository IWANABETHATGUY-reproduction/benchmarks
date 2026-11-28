import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2344 } from '../c23/c2344';
import { Component2345 } from '../c23/c2345';
import { Component2346 } from '../c23/c2346';

interface Item781<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode781 { Compact, Expanded, Hidden }

export interface Component781Props extends BaseProps {
  label?: string;
  initialMode?: Mode781;
  children?: ReactNode;
}

function computeItems781(seed: number, size: number): Item781[] {
  const items: Item781[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 266) % 997 });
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

export function Component781({ id, depth, className, onSelect, label = 'Component 781', initialMode = Mode781.Compact }: Component781Props) {
  const [mode, setMode] = useState<Mode781>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems781(266, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode781.Compact ? Mode781.Expanded : Mode781.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode781.Hidden) return null;

  return (
    <section className={classNames('component-781', className, mode === Mode781.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode781.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2344 id={id + '-2344'} depth={depth + 1} onSelect={onSelect} />
        <Component2345 id={id + '-2345'} depth={depth + 1} onSelect={onSelect} />
        <Component2346 id={id + '-2346'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
