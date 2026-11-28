import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2311 } from '../c23/c2311';
import { Component2312 } from '../c23/c2312';
import { Component2313 } from '../c23/c2313';

interface Item770<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode770 { Compact, Expanded, Hidden }

export interface Component770Props extends BaseProps {
  label?: string;
  initialMode?: Mode770;
  children?: ReactNode;
}

function computeItems770(seed: number, size: number): Item770[] {
  const items: Item770[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 261) % 997 });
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

export function Component770({ id, depth, className, onSelect, label = 'Component 770', initialMode = Mode770.Compact }: Component770Props) {
  const [mode, setMode] = useState<Mode770>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems770(261, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode770.Compact ? Mode770.Expanded : Mode770.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode770.Hidden) return null;

  return (
    <section className={classNames('component-770', className, mode === Mode770.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode770.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2311 id={id + '-2311'} depth={depth + 1} onSelect={onSelect} />
        <Component2312 id={id + '-2312'} depth={depth + 1} onSelect={onSelect} />
        <Component2313 id={id + '-2313'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
