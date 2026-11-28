import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component838 } from '../c8/c838';
import { Component839 } from '../c8/c839';
import { Component840 } from '../c8/c840';

interface Item279<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode279 { Compact, Expanded, Hidden }

export interface Component279Props extends BaseProps {
  label?: string;
  initialMode?: Mode279;
  children?: ReactNode;
}

function computeItems279(seed: number, size: number): Item279[] {
  const items: Item279[] = [];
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

export function Component279({ id, depth, className, onSelect, label = 'Component 279', initialMode = Mode279.Compact }: Component279Props) {
  const [mode, setMode] = useState<Mode279>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems279(494, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode279.Compact ? Mode279.Expanded : Mode279.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode279.Hidden) return null;

  return (
    <section className={classNames('component-279', className, mode === Mode279.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode279.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component838 id={id + '-838'} depth={depth + 1} onSelect={onSelect} />
        <Component839 id={id + '-839'} depth={depth + 1} onSelect={onSelect} />
        <Component840 id={id + '-840'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
