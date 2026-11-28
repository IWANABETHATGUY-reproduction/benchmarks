import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2947 } from '../c29/c2947';
import { Component2948 } from '../c29/c2948';
import { Component2949 } from '../c29/c2949';

interface Item982<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode982 { Compact, Expanded, Hidden }

export interface Component982Props extends BaseProps {
  label?: string;
  initialMode?: Mode982;
  children?: ReactNode;
}

function computeItems982(seed: number, size: number): Item982[] {
  const items: Item982[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 494) % 997 });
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

export function Component982({ id, depth, className, onSelect, label = 'Component 982', initialMode = Mode982.Compact }: Component982Props) {
  const [mode, setMode] = useState<Mode982>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems982(494, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode982.Compact ? Mode982.Expanded : Mode982.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode982.Hidden) return null;

  return (
    <section className={classNames('component-982', className, mode === Mode982.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode982.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2947 id={id + '-2947'} depth={depth + 1} onSelect={onSelect} />
        <Component2948 id={id + '-2948'} depth={depth + 1} onSelect={onSelect} />
        <Component2949 id={id + '-2949'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
