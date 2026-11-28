import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1108 } from '../c11/c1108';
import { Component1109 } from '../c11/c1109';
import { Component1110 } from '../c11/c1110';

interface Item369<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode369 { Compact, Expanded, Hidden }

export interface Component369Props extends BaseProps {
  label?: string;
  initialMode?: Mode369;
  children?: ReactNode;
}

function computeItems369(seed: number, size: number): Item369[] {
  const items: Item369[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 194) % 997 });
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

export function Component369({ id, depth, className, onSelect, label = 'Component 369', initialMode = Mode369.Compact }: Component369Props) {
  const [mode, setMode] = useState<Mode369>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems369(194, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode369.Compact ? Mode369.Expanded : Mode369.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode369.Hidden) return null;

  return (
    <section className={classNames('component-369', className, mode === Mode369.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode369.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1108 id={id + '-1108'} depth={depth + 1} onSelect={onSelect} />
        <Component1109 id={id + '-1109'} depth={depth + 1} onSelect={onSelect} />
        <Component1110 id={id + '-1110'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
