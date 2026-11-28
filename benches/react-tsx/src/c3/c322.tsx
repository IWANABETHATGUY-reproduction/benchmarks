import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component967 } from '../c9/c967';
import { Component968 } from '../c9/c968';
import { Component969 } from '../c9/c969';

interface Item322<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode322 { Compact, Expanded, Hidden }

export interface Component322Props extends BaseProps {
  label?: string;
  initialMode?: Mode322;
  children?: ReactNode;
}

function computeItems322(seed: number, size: number): Item322[] {
  const items: Item322[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 234) % 997 });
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

export function Component322({ id, depth, className, onSelect, label = 'Component 322', initialMode = Mode322.Compact }: Component322Props) {
  const [mode, setMode] = useState<Mode322>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems322(234, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode322.Compact ? Mode322.Expanded : Mode322.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode322.Hidden) return null;

  return (
    <section className={classNames('component-322', className, mode === Mode322.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode322.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component967 id={id + '-967'} depth={depth + 1} onSelect={onSelect} />
        <Component968 id={id + '-968'} depth={depth + 1} onSelect={onSelect} />
        <Component969 id={id + '-969'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
