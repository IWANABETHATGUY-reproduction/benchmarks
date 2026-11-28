import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1066 } from '../c10/c1066';
import { Component1067 } from '../c10/c1067';
import { Component1068 } from '../c10/c1068';

interface Item355<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode355 { Compact, Expanded, Hidden }

export interface Component355Props extends BaseProps {
  label?: string;
  initialMode?: Mode355;
  children?: ReactNode;
}

function computeItems355(seed: number, size: number): Item355[] {
  const items: Item355[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 307) % 997 });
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

export function Component355({ id, depth, className, onSelect, label = 'Component 355', initialMode = Mode355.Compact }: Component355Props) {
  const [mode, setMode] = useState<Mode355>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems355(307, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode355.Compact ? Mode355.Expanded : Mode355.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode355.Hidden) return null;

  return (
    <section className={classNames('component-355', className, mode === Mode355.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode355.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1066 id={id + '-1066'} depth={depth + 1} onSelect={onSelect} />
        <Component1067 id={id + '-1067'} depth={depth + 1} onSelect={onSelect} />
        <Component1068 id={id + '-1068'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
