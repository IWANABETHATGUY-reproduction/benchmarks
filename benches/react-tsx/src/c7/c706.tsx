import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2119 } from '../c21/c2119';
import { Component2120 } from '../c21/c2120';
import { Component2121 } from '../c21/c2121';

interface Item706<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode706 { Compact, Expanded, Hidden }

export interface Component706Props extends BaseProps {
  label?: string;
  initialMode?: Mode706;
  children?: ReactNode;
}

function computeItems706(seed: number, size: number): Item706[] {
  const items: Item706[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 609) % 997 });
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

export function Component706({ id, depth, className, onSelect, label = 'Component 706', initialMode = Mode706.Compact }: Component706Props) {
  const [mode, setMode] = useState<Mode706>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems706(609, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode706.Compact ? Mode706.Expanded : Mode706.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode706.Hidden) return null;

  return (
    <section className={classNames('component-706', className, mode === Mode706.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode706.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2119 id={id + '-2119'} depth={depth + 1} onSelect={onSelect} />
        <Component2120 id={id + '-2120'} depth={depth + 1} onSelect={onSelect} />
        <Component2121 id={id + '-2121'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
