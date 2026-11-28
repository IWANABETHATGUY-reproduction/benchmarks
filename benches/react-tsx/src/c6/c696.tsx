import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2089 } from '../c20/c2089';
import { Component2090 } from '../c20/c2090';
import { Component2091 } from '../c20/c2091';

interface Item696<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode696 { Compact, Expanded, Hidden }

export interface Component696Props extends BaseProps {
  label?: string;
  initialMode?: Mode696;
  children?: ReactNode;
}

function computeItems696(seed: number, size: number): Item696[] {
  const items: Item696[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 384) % 997 });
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

export function Component696({ id, depth, className, onSelect, label = 'Component 696', initialMode = Mode696.Compact }: Component696Props) {
  const [mode, setMode] = useState<Mode696>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems696(384, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode696.Compact ? Mode696.Expanded : Mode696.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode696.Hidden) return null;

  return (
    <section className={classNames('component-696', className, mode === Mode696.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode696.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2089 id={id + '-2089'} depth={depth + 1} onSelect={onSelect} />
        <Component2090 id={id + '-2090'} depth={depth + 1} onSelect={onSelect} />
        <Component2091 id={id + '-2091'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
